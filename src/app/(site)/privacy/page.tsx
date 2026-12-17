import { PageHero, Prose } from '@/components/ui';
export const metadata = { title: 'Privacy Policy' };
export default function Page() {
  return (<><PageHero title="Privacy Policy" /><Prose>
    <p>This is a template notice and should be reviewed by your legal counsel before launch. Last updated {new Date().getFullYear()}.</p>
    <h2>Scope</h2><p>This Privacy Policy describes how AutoAnnotate (“we”) operates the service at this website and in the application.</p>
    <h2>Your data</h2><p>Content you upload remains yours. It is stored in your isolated workspace and processed by AI providers solely to deliver the annotation features you request.</p>
    <h2>Contact</h2><p>Questions: support@autoannotate.app</p></Prose></>);
}
