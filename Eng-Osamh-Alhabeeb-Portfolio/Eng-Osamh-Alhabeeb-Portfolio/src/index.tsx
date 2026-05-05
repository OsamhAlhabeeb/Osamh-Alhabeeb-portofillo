import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

app.use('*', cors())
app.use('/static/*', serveStatic({ root: './' }))

// ─── In-memory store ───
const store: {
  data: Record<string, string>
  messages: Array<{ id: string; name: string; email: string; subject: string; message: string; date: string; read: boolean }>
} = {
  data: {
    name: 'Osamh Alhabbeeb',
    nameAr: 'م. أسامة مطهر الحبيب',
    title: 'Senior Systems Architect & IT Solutions Engineer',
    titleAr: 'هندسة الحلول الرقمية | معمارية البيانات الضخمة | تطوير الأنظمة عالية الأداء',
    bio: 'مهندس تقنية معلومات متخصص في تصميم وهندسة الأنظمة المؤسسية المعقدة. أبني أصولاً تقنية عالية الأداء قابلة للتوسع والاستقرار لدعم نمو الشركات.',
    email: 'osamhzaid@gmail.com',
    linkedin: 'https://www.linkedin.com/in/osamh-al-habeeb-6b236a312?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    telegram: 'https://t.me/Osamh_alhabeeb',
    whatsapp: 'https://wa.me/+967777162716',
    instagram: 'https://www.instagram.com/osamhalhabeeb?igsh=a3VsZXppa2xxc2Vo',
    facebook: 'https://www.facebook.com/share/18i3sY9EEH/',
    github: 'https://github.com/OsamhAlhabeeb',
    discord: 'https://discordapp.com/users/osamh_alhabeeb',
    location: 'Yemen',
    photo: '/static/profile.jpg',
    adminPassword: 'admin2024',
    stat1Value: '3+',  stat1Label: 'Years Exp.',
    stat2Value: '30+', stat2Label: 'Projects',
    stat3Value: '15+', stat3Label: 'Clients',
    stat4Value: '5+',  stat4Label: 'Systems',
    roleCard1: 'Senior Systems Architect',
    roleCard2: 'IT Solutions Engineer',
    roleCard3: 'Data Architect',
    roleCard4: 'Enterprise Designer',
    // Telegram channel card (editable)
    tgChannelName: 'قناة Eng. Osamh IT',
    tgChannelUrl:  'https://t.me/Eng_osamh_IT',
    tgChannelDesc: 'منشورات تقنية في هندسة الأنظمة والبرمجة وتكنولوجيا المعلومات',
    tgCommunityName: 'مجتمع Osamh Engineering Hub',
    tgCommunityUrl:  'https://t.me/Osamh_Engineering_Hub_IT',
    tgCommunityDesc: 'مجتمع تقني متخصص في هندسة الأنظمة وتطوير البرمجيات',
  },
  messages: []
}

app.get('/api/data', (c) => c.json(store.data))

app.post('/api/data', async (c) => {
  const body = await c.req.json()
  Object.assign(store.data, body)
  return c.json({ ok: true })
})

app.get('/api/messages', (c) => c.json(store.messages))

app.post('/api/messages', async (c) => {
  const body = await c.req.json()
  const msg = {
    id: Date.now().toString(),
    name: body.name || '',
    email: body.email || '',
    subject: body.subject || '',
    message: body.message || '',
    date: new Date().toISOString(),
    read: false
  }
  store.messages.unshift(msg)
  return c.json({ ok: true, id: msg.id })
})

app.patch('/api/messages/:id', async (c) => {
  const id = c.req.param('id')
  const msg = store.messages.find(m => m.id === id)
  if (msg) msg.read = true
  return c.json({ ok: true })
})

app.delete('/api/messages/:id', (c) => {
  const id = c.req.param('id')
  store.messages = store.messages.filter(m => m.id !== id)
  return c.json({ ok: true })
})

app.get('/', (c) => c.html(`<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <meta name="description" content="Osamh Alhabbeeb — Senior Systems Architect & IT Solutions Engineer"/>
  <title>Osamh Alhabbeeb | Senior Systems Architect</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Cairo:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet"/>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%230D1B2A'/><text y='72' x='50' text-anchor='middle' font-size='60' fill='%231B6FFF' font-family='Arial' font-weight='900'>O</text></svg>"/>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"/>
  <link rel="stylesheet" href="/static/style.css"/>
</head>
<body class="dark">
  <div id="app"></div>
  <script src="/static/app.js"></script>
</body>
</html>`))

export default app
