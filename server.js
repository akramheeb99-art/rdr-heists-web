require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const passport = require('passport');
const DiscordStrategy = require('passport-discord').Strategy;
const path = require('path');
const User = require('./models/User');
const Guild = require('./models/Guild');

const app = express();
app.set('trust proxy', 1);
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// الاتصال بقاعدة البيانات MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ تم الاتصال بقاعدة بيانات MongoDB بنجاح'))
    .catch(err => console.error('❌ خطأ في الاتصال بقاعدة البيانات:', err));

// إعداد الجلسات
app.use(session({
    name: 'rdr_heists_sid',
    secret: process.env.SESSION_SECRET || 'rdr_heists_fallback_secret_1885',
    resave: false,
    saveUninitialized: false,
    proxy: true,
    cookie: {
        secure: true,
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 1000 * 60 * 60 * 24 * 7
    }
}));

app.use(passport.initialize());
app.use(passport.session());

// إعداد استراتيجية تسجيل الدخول عبر ديسكورد
passport.serializeUser((sessionUser, done) => done(null, sessionUser));
passport.deserializeUser((sessionUser, done) => done(null, sessionUser));

passport.use(new DiscordStrategy({
    clientID: process.env.DISCORD_CLIENT_ID,
    clientSecret: process.env.DISCORD_CLIENT_SECRET,
    callbackURL: process.env.DISCORD_CALLBACK_URL,
    scope: ['identify']
}, async (accessToken, refreshToken, profile, done) => {
    try {
        let user = await User.findOne({ guild: process.env.GUILD_ID, user: profile.id });
        if (!user) {
            user = await User.create({
                guild: process.env.GUILD_ID,
                user: profile.id,
                characters: []
            });
        }
        return done(null, {
            id: user._id.toString(),
            discordId: profile.id,
            username: profile.username,
            avatar: profile.avatar
        });
    } catch (err) {
        return done(err, null);
    }
}));

// مسارات تسجيل الدخول والخروج
app.get('/auth/discord', passport.authenticate('discord'));

app.get('/auth/discord/callback', (req, res, next) => {
    passport.authenticate('discord', (err, user, info) => {
        if (err) {
            console.error('❌ خطأ في Discord OAuth Callback:', err);
            return res.status(500).send(`خطأ في تسجيل الدخول عبر ديسكورد: ${err.message || err}`);
        }
        if (!user) {
            console.warn('⚠️ فشل تسجيل الدخول عبر ديسكورد:', info);
            return res.redirect('/?auth=failed');
        }
        req.logIn(user, (loginErr) => {
            if (loginErr) {
                console.error('❌ خطأ في حفظ الجلسة (req.logIn):', loginErr);
                return res.status(500).send('خطأ في إنشاء الجلسة بعد تسجيل الدخول');
            }
            return res.redirect('/');
        });
    })(req, res, next);
});

app.get('/auth/logout', (req, res) => {
    req.logout(() => res.redirect('/'));
});

// جلب بيانات اللاعب والشخصية المفعلة وحقيبتها
app.get('/api/user', async (req, res) => {
    if (!req.user) return res.json({ loggedIn: false });

    try {
        const discordId = req.user.discordId;
        const guildDoc = await Guild.findOne({ guild: process.env.GUILD_ID });
        const joinInfo = guildDoc?.joins?.find(j => j.user === discordId);
        const charIndex = joinInfo?.character ?? 0;

        const userDoc = await User.findOne({
            guild: process.env.GUILD_ID,
            user: discordId
        });

        const character = userDoc?.characters?.[charIndex] || null;

        res.json({
            loggedIn: true,
            userId: discordId,
            username: req.user.username || 'لاعب',
            avatar: req.user.avatar || null,
            characterIndex: charIndex,
            characterName: character?.id?.name || character?.name || `شخصية #${charIndex + 1}`,
            clamped: Boolean(character?.clamped),
            inPrison: Boolean(character?.prison?.status),
            inventory: character?.inv || []
        });
    } catch (err) {
        console.error('Error fetching character data:', err);
        res.status(500).json({ loggedIn: false, error: 'Database error' });
    }
});

// خصم أداة أو أكثر من حقيبة الشخصية الحالية بعد استخدامها في السرقة
app.post('/api/consume-item', async (req, res) => {
    if (!req.user) return res.status(401).json({ success: false, message: 'غير مسجل دخول' });

    const { itemCode, amount = 1, items } = req.body;
    const toConsume = Array.isArray(items) && items.length > 0
        ? items
        : (itemCode ? [{ itemCode, amount }] : []);

    if (toConsume.length === 0) {
        return res.status(400).json({ success: false, message: 'اسم الأداة مطلوب' });
    }

    try {
        const discordId = req.user.discordId;
        const guildDoc = await Guild.findOne({ guild: process.env.GUILD_ID });
        const joinInfo = guildDoc?.joins?.find(j => j.user === discordId);
        const charIndex = joinInfo?.character ?? 0;

        const userDoc = await User.findOne({
            guild: process.env.GUILD_ID,
            user: discordId
        });

        if (!userDoc || !userDoc.characters?.[charIndex]) {
            return res.status(404).json({ success: false, message: 'الشخصية غير موجودة' });
        }

        const character = userDoc.characters[charIndex];
        character.inv = character.inv || [];

        for (const reqItem of toConsume) {
            const qty = Number(reqItem.amount || 1);
            const found = character.inv.find(i => i.item === reqItem.itemCode);
            if (!found || Number(found.count || 0) < qty) {
                return res.status(400).json({
                    success: false,
                    message: `لا تملك الكمية الكافية من الأداة: ${reqItem.itemCode}`
                });
            }
        }

        for (const reqItem of toConsume) {
            const qty = Number(reqItem.amount || 1);
            const found = character.inv.find(i => i.item === reqItem.itemCode);
            if (found) {
                found.count = Number(found.count) - qty;
            }
        }

        character.inv = character.inv.filter(i => Number(i.count) > 0);
        userDoc.markModified(`characters.${charIndex}.inv`);
        await userDoc.save();

        res.json({ success: true, inventory: character.inv });
    } catch (err) {
        console.error('Error consuming item:', err);
        res.status(500).json({ success: false, message: 'خطأ في تحديث الحقيبة' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 الموقع يعمل الآن على الرابط: http://localhost:${PORT}`);
});