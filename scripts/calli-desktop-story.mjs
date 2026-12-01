export const desktopStory = `
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CodeXml, FileText, Folder, Globe, Mail, NotebookPen } from 'lucide-react';
import { Window, WindowPane } from '../components';
import { DockFigure } from '../dock-figure';
import { Frame } from '../shell';
import { themeOf } from './helpers';

const meta = { title: 'Calli/Devices/Desktop/Website', parameters: { layout: 'fullscreen' } } satisfies Meta;
export default meta;

const width = 1080;
const height = 680;
const apps = [
  { id: 'files', name: 'Files', icon: Folder },
  { id: 'notes', name: 'Notes', icon: NotebookPen },
  { id: 'mail', name: 'Mail', icon: Mail },
  { id: 'editor', name: 'Editor', icon: CodeXml },
  { id: 'web', name: 'Web', icon: Globe },
];
const files = [
  ['Harbour survey', Folder, 'Folder'],
  ['Tide tables', Folder, 'Folder'],
  ['Field recordings', Folder, 'Folder'],
  ['Site plan.pdf', FileText, '2.8 MB'],
  ['Visit schedule.txt', FileText, '12 KB'],
] as const;
const notes = [
  ['North Quay survey', 'Site visit · 24 Nov'],
  ['Harbour notes', 'Fieldwork · 18 Nov'],
  ['Equipment checklist', 'Planning · 12 Nov'],
  ['Tide observations', 'Fieldwork · 3 Nov'],
];

export const Workspace: StoryObj<typeof meta> = {
  render: (_, { globals }) => (
    <Frame wallpaper="always" theme={themeOf(globals)} width={width} height={height}>
      <Window title="Files" style={{ position: 'absolute', left: 440, top: 94, width: 558, height: 416, boxShadow: '0 18px 46px #0a09212a' }}>
        <WindowPane style={{ padding: 24 }}>
          <div className="ct-textSm ct-muted">Home / Documents</div>
          <h3 className="ct-textLg" style={{ margin: '16px 0' }}>Harbour project</h3>
          {files.map(([name, Icon, detail]) => (
            <div key={name} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '13px 6px', borderTop: '1px solid var(--calli-border)' }}>
              <Icon size={17} aria-hidden />
              <span className="ct-textSm">{name}</span>
              <span className="ct-textXs ct-muted" style={{ marginLeft: 'auto' }}>{detail}</span>
            </div>
          ))}
        </WindowPane>
      </Window>
      <Window title="Notes" style={{ position: 'absolute', left: 115, top: 234, width: 670, height: 370, boxShadow: '0 20px 54px #0a09213d' }}>
        <div style={{ width: 189, flexShrink: 0, padding: 10, borderRight: '1px solid var(--calli-border)', background: 'var(--calli-muted)' }}>
          <div className="ct-textXs ct-muted" style={{ padding: '9px 10px 12px' }}>PROJECT NOTES</div>
          {notes.map(([name, detail], index) => (
            <div key={name} style={{ padding: '11px 10px', borderRadius: 8, background: index === 0 ? 'var(--calli-tintContainer)' : undefined }}>
              <div className="ct-textSm" style={{ fontWeight: 600 }}>{name}</div>
              <div className="ct-textXs ct-muted" style={{ marginTop: 4 }}>{detail}</div>
            </div>
          ))}
        </div>
        <WindowPane style={{ padding: '30px 26px' }}>
          <div className="ct-textXs ct-muted">Tuesday, 24 November</div>
          <h2 className="ct-textLg" style={{ margin: '11px 0 13px', fontSize: 24 }}>North Quay survey</h2>
          <p className="ct-textMd" style={{ margin: '0 0 20px' }}>The team will meet by the harbour office at low tide. Start with the east pier, then follow the quay to the slipway.</p>
          <div className="ct-textSm" style={{ fontWeight: 600 }}>Before we leave</div>
          <ul className="ct-textSm" style={{ margin: '10px 0', paddingLeft: 19, lineHeight: 1.8 }}>
            <li>Print the updated tide table</li>
            <li>Charge the recorder and camera</li>
            <li>Share the marked site plan</li>
          </ul>
        </WindowPane>
      </Window>
      <DockFigure edge="left" width={width} height={height} apps={apps} status={{ notes: 'focused', files: 'open' }} media="none" tray={[]} />
    </Frame>
  ),
};
`
