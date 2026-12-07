import { useState } from "react";
import styles from "./WorkPreview.module.css";

const work = [
  { name: "Powermax", type: "Commerce", image: "/projects/powermax-live.webp", url: "https://powermaxfitness.net/", detail: "Storefront experiences connected to payments, inventory and fulfilment.", stack: "Laravel · MySQL · REST APIs" },
  { name: "PowerDesk", type: "Operations", image: "/projects/powerdesk-live.webp", url: "https://crm.powermaxfitness.net/login", detail: "An internal CRM with service workflows and reliable event delivery.", stack: "Laravel 11 · Inertia · React" },
  { name: "BrandFuel", type: "Content", image: "/projects/brandfuel-live.webp", url: "https://brandfuel.co.in/", detail: "A purpose-built Laravel CMS for content and marketing operations.", stack: "Laravel · Bootstrap · MySQL" },
];

export default function WorkPreview() {
  const [selected, setSelected] = useState(0);
  const item = work[selected];
  return <div className={styles.workbench}>
    <div className={styles.topline}><span>Built for the real world</span><span>Selected work / 2026</span></div>
    <div className={styles.tabs} aria-label="Explore my work">
      {work.map((project, index) => <button key={project.name} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>{project.name}</button>)}
    </div>
    <div className={styles.browser}>
      <div className={styles.chrome}><span aria-hidden="true">● ● ●</span><span>{new URL(item.url).hostname}</span><span>Preview</span></div>
      <img src={item.image} alt={item.name + " public website preview"} width="1440" height="1000" />
    </div>
    <a className={styles.open} href={item.url} target="_blank" rel="noreferrer" aria-label={"Open " + item.name + " website"}>Visit website <span aria-hidden="true">↗</span></a>
    <div className={styles.caption} aria-live="polite"><span>{item.type}</span><h2>{item.name}</h2><p>{item.detail}</p><small>{item.stack}</small></div>
    <div className={styles.bottom}><span>Explore the work. See the thinking.</span><button type="button" aria-label="Next project" onClick={() => setSelected((selected + 1) % work.length)}>→</button></div>
  </div>;
}
