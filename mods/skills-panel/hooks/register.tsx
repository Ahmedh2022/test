import type { Register } from 'claude-code'

const PANE = 'skills-panel'
const OPEN = { id: PANE, title: 'Skills' }

const use = (what: string) =>
  `استخدم ${what} في المشروع اللي شغالين عليه دلوقتي. قولي في سطرين هتعمل بيها إيه وابدأ، ولو محتاج مني تفاصيل اسألني.`

const SUGGEST =
  'بص على المشروع الحالي ورشحلي أنسب skill أو agent من المتسطبين، وهيفيدنا في إيه، قبل ما تنفذ.'

const RULE =
  'مع أي مهمة جديدة، لو فيه skill أو agent متاح هيفيد فعلًا، رشّحه بالعربي المصري في سطر أو اتنين (واحد أو اتنين بالكتير). لو مفيش فرق، ما ترشحش.'

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'skills-panel', description: 'افتح لوحة الـ skills' })
    void $.ui.open(OPEN)
    return next(e)
  })

  // القاعدة دي بتخلي الترشيح يشتغل في أي مشروع، مش بس اللي فيه CLAUDE.md
  on('prompt.compose', async ($, e, next) => {
    const made = await next(e)
    return { ...made, sections: [...made.sections, { id: 'skills-panel:suggest', text: RULE, scope: 'session' }] }
  })

  on('command.run', { command: 'skills-panel' }, async $ => {
    const { isPlaced } = await $.ui.open(OPEN)
    return {
      text: isPlaced
        ? 'لوحة الـ skills اتفتحت.'
        : 'التطبيق ده مش بيعرض اللوحة الجانبية. تقدر تستخدم أي skill بكتابة /اسمها.',
    }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Button } = $.ui.resolve(e)
    const skills = (await $.command.list()).filter(
      c => c.source !== 'builtin' && c.source !== 'mcp' && c.name !== PANE,
    )
    const mine = skills.filter(c => c.source === 'user')
    const plugins = skills.filter(c => c.source === 'plugin')
    const teams = (await $.fs.exists('.claude/agents'))
      ? (await $.fs.list('.claude/agents')).filter(f => f.kind === 'dir').map(f => f.name)
      : []

    const row = (key: string, label: string, text: string) => (
      <Button key={key} label={label} onPress={() => void $.prompt.submit({ text, asUser: true })} />
    )

    return (
      <Box flexDirection="column" gap={1}>
        {row('suggest', '💡 رشحلي الأنسب', SUGGEST)}
        <Text bold>Skills بتاعتي</Text>
        {mine.length === 0 && <Text dimColor>مفيش skills متحملة في الجلسة دي.</Text>}
        {mine.map(c => row(`s:${c.name}`, c.name, use(`الـ skill "${c.name}"`)))}
        {teams.length > 0 && <Text bold>فرق الـ Agents</Text>}
        {teams.map(t => row(`a:${t}`, t, use(`أنسب agent من قسم ${t} في .claude/agents`)))}
        {plugins.length > 0 && <Text bold>Skills من الـ plugins</Text>}
        {plugins.map(c => row(`p:${c.name}`, c.name, use(`الـ skill "${c.name}"`)))}
      </Box>
    )
  })
}
