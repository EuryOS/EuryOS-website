export const tabletStory = `
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CalendarDays, Check, Circle, Folder, Globe, Mail, NotebookPen } from 'lucide-react';
import { List, ListRow } from '../components';
import { DockFigure } from '../dock-figure';
import { SearchField } from '../forms';
import { Frame } from '../shell';
import { themeOf } from './helpers';

const meta = { title: 'Calli/Devices/Tablet/Website', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;

const width = 1024;
const height = 768;
const apps = [
  { id: 'notes', name: 'Notes', icon: NotebookPen },
  { id: 'files', name: 'Files', icon: Folder },
  { id: 'mail', name: 'Mail', icon: Mail },
  { id: 'calendar', name: 'Calendar', icon: CalendarDays },
  { id: 'web', name: 'Web', icon: Globe },
];

const notes = [
  { title: 'North Quay survey', date: '24 November', body: 'Meet by the harbour office at low tide. Walk the east pier first, then follow the quay to the slipway.' },
  { title: 'Harbour notes', date: '18 November', body: 'The east pier needs new fenders before the winter storms. Ask the harbour office for the installation schedule.' },
  { title: 'Equipment checklist', date: '12 November', body: 'Pack the field recorder, a spare battery, the camera and a waterproof notebook.' },
  { title: 'Tide observations', date: '3 November', body: 'Compare the published low tide with the reading at the slipway. Record any difference in the margin.' },
];
const tasks = ['Print the updated tide table', 'Charge the recorder and camera', 'Share the marked site plan'];

function TabletNotes() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(notes[0]);
  const shown = notes.filter((note) => note.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <section aria-label="Notes" style={{ position: 'absolute', inset: '52px 48px 112px', display: 'grid', gridTemplateColumns: '282px minmax(0, 1fr)', overflow: 'hidden', border: '1px solid var(--calli-border)', borderRadius: 20, background: 'var(--calli-card)', boxShadow: '0 18px 46px #0a092138' }}>
      <aside style={{ padding: '23px 14px', borderRight: '1px solid var(--calli-border)', background: 'var(--calli-muted)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 10px 18px' }}>
          <NotebookPen size={20} aria-hidden />
          <strong className="ct-textLg">Notes</strong>
        </div>
        <SearchField value={query} onChange={setQuery} placeholder="Search notes" label="Search notes" />
        <div className="ct-textSm ct-muted" style={{ padding: '24px 10px 8px' }}>Harbour project</div>
        {shown.length ? (
          <List label="Harbour project">
            {shown.map((note) => (
              <ListRow key={note.title} title={note.title} detail={note.date} current={selected === note} onClick={() => setSelected(note)} />
            ))}
          </List>
        ) : <p className="ct-textSm ct-muted" style={{ marginInline: 10 }}>No matching notes</p>}
      </aside>
      <article style={{ padding: '42px 44px' }}>
        <div className="ct-textSm ct-muted">{selected.date}</div>
        <h1 style={{ margin: '8px 0 18px', fontSize: 36, lineHeight: 1.14, fontWeight: 650, letterSpacing: '-0.035em' }}>{selected.title}</h1>
        <p className="ct-textLg" style={{ margin: 0, maxWidth: 460, lineHeight: 1.55 }}>{selected.body}</p>
        {selected === notes[0] ? (
          <>
            <h2 className="ct-textMd" style={{ margin: '30px 0 10px', fontWeight: 650 }}>Before we leave</h2>
            <ul aria-label="Preparation" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {tasks.map((task, index) => (
                <li key={task} className="ct-textMd" style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 44, borderBottom: '1px solid var(--calli-border)' }}>
                  {index === 0 ? <Check aria-label="Complete" role="img" size={17} style={{ color: 'var(--calli-tint)' }} /> : <Circle aria-hidden size={15} style={{ color: 'var(--calli-mutedForeground)' }} />}
                  {task}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </article>
    </section>
  );
}

export const Workspace: StoryObj<typeof meta> = {
  render: (_, { globals }) => (
    <Frame wallpaper="always" theme={themeOf(globals)} width={width} height={height} radius={28} input="touch">
      <TabletNotes />
      <DockFigure edge="bottom" form="tablet" width={width} height={height} apps={apps} status={{ notes: 'focused' }} media="none" tray={[]} />
    </Frame>
  ),
};
`
