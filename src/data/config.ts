// Single source of truth for prices, limits, example figures and destinations.
// Extras have no approved numeric price: quote them rather than inventing fees.
export const config = {
 pricingPublished:false,
 login:'https://manager.patchsre.com/ui/',
 freeAccess:'mailto:hola@patchsre.com?subject=Acceso%20gratis%20a%20Patch',
 demo:'mailto:hola@patchsre.com?subject=Demo%20de%20Patch',
 contact:'mailto:hola@patchsre.com', checkout:'https://api.patchsre.com/checkout',
 mcp:'https://manager.patchsre.com/mcp',
 prices:{msp:1.5,pro:1}, limits:{freeHosts:5,freeClients:1,minHosts:50,defaultHosts:100,includedClients:10,proHosts:1000,sliderMax:5000},
 figures:{discarded:359,total:545,ports:0,posture:96,affected:7,notExposed:4,patched:3,exampleClients:30,exampleHosts:800,cve:'CVE-2026-31431',kernel:'6.8.0-149'},
 linuxCoverage:[
  'Debian, Raspbian, Ubuntu, Alpine, Rocky Linux, AlmaLinux, Oracle Linux, RHEL 7+, CentOS 7, Amazon Linux, CloudLinux, SLES 12/15, openSUSE Leap, Photon OS, Azure Linux, Mageia, openEuler, Arch Linux, CachyOS, Manjaro, EndeavourOS',
  'Proxmox VE',
  'CentOS Stream, Fedora',
 ],
};
export const command = `mcp add patch ${config.mcp} --header "Authorization: Bearer pmk_…"`;
// Plugin para Claude Code y Codex (github.com/NimboxSRE/patch-agent): MCP de Patch, skills y patch-watch.
export const pluginRepo = 'https://github.com/NimboxSRE/patch-agent';
export const installs = [
 `claude plugin marketplace add NimboxSRE/patch-agent\nclaude plugin install patch@nimboxsre`,
 `codex plugin marketplace add NimboxSRE/patch-agent\ncodex plugin add patch@nimboxsre\nexport PATCH_TOKEN=pmk_…`,
 command,
];
