import {config} from './config';

export const operator = {
  name: 'Aitor Roma Vázquez',
  taxId: '47932867Q',
  address: 'Martí Casals, 6, 1º 1ª, 25120 Alfarràs (Lleida)',
  email: config.contact.replace(/^mailto:/, ''),
};

const aepd = {label: 'Agencia Española de Protección de Datos', href: 'https://www.aepd.es/'};
type Section = {title: string; text: string; link?: {label: string; href: string}};
type Document = {intro: string; sections: Section[]};
type Documents = [Document, Document, Document];

const es: Documents = [
  {
    intro: 'Este aviso identifica al titular de patchsre.com y regula el uso de su web pública, de acuerdo con el artículo 10 de la Ley 34/2002 (LSSI-CE).',
    sections: [
      {title: 'Alcance del sitio', text: 'Esta web presenta Patch by NimboxSRE, un servicio de inventario y gestión del parcheo para servidores Linux y Windows, con distinto alcance por sistema. La información de la web es informativa. Abrir la portada o pedir una demo no supone contratar un plan de pago. El uso del panel y la contratación se rigen por las condiciones aplicables al servicio.'},
      {title: 'Contenidos y enlaces', text: 'Los nombres, logotipos y contenidos están protegidos por los derechos de sus respectivos titulares. Los enlaces a otros sitios se ofrecen como referencia; consulta las condiciones aplicables en cada destino.'},
    ],
  },
  {
    intro: 'Esta política explica el tratamiento de datos al navegar por patchsre.com o contactar por correo. No cubre el tratamiento en el panel de Patch ni el de los inventarios de servidores aportados al servicio.',
    sections: [
      {title: 'Contacto, demos y solicitudes de alta', text: 'Si nos escribes, tratamos tu correo, los datos identificativos que nos facilites y el contenido del mensaje. Los utilizamos para atender la consulta, gestionar una demo o tramitar el acceso solicitado. La base jurídica es la aplicación de medidas precontractuales a petición tuya cuando solicitas el servicio (art. 6.1.b del RGPD) y el interés legítimo de atender consultas profesionales en los demás casos (art. 6.1.f). Facilitar estos datos es voluntario, pero sin un medio de contacto no podremos responder.'},
      {title: 'Navegación y seguridad', text: 'La infraestructura de la web puede tratar la IP, la fecha y hora y los datos de la petición. El script de NimWAF comunica información de la visita, como la URL, la página de procedencia, el idioma, la zona horaria, el tamaño de pantalla y señales de automatización. La finalidad es observar el tráfico y detectar actividad automatizada o abusiva. La base jurídica para el tratamiento de seguridad es el interés legítimo de proteger la disponibilidad y la integridad del sitio (art. 6.1.f del RGPD), sin perjuicio de las reglas específicas sobre almacenamiento en el navegador.'},
      {title: 'Destinatarios y conservación', text: 'Para servir y proteger la web intervienen GitHub Pages, Cloudflare y NimWAF. El proveedor de correo interviene en la entrega y gestión de los mensajes. También cabe comunicar datos a las autoridades cuando lo exija la ley. Los mensajes se conservan mientras se tramita la solicitud y, si procede, durante los plazos necesarios para atender obligaciones o reclamaciones. Los registros técnicos se conservan según los plazos de operación y seguridad de los servicios que los generan.'},
      {title: 'Tus derechos', text: 'Puedes solicitar acceso, rectificación, supresión, limitación, oposición o portabilidad, cuando proceda, escribiendo al correo de contacto indicado arriba. También puedes presentar una reclamación ante la autoridad de control.', link: aepd},
    ],
  },
  {
    intro: 'Esta política se refiere a la web pública de patchsre.com. El panel de Patch y los sitios enlazados pueden aplicar sus propias políticas.',
    sections: [
      {title: 'Cookies y almacenamiento local', text: 'La web no instala cookies publicitarias. El componente NimWAF puede guardar un token de comprobación en el almacenamiento local de tu navegador para reconocer una comprobación de seguridad ya realizada. No es una cookie; puede permanecer en el navegador hasta que se borren los datos del sitio.'},
      {title: 'Cómo borrar el almacenamiento', text: 'Puedes borrar los datos de patchsre.com desde los ajustes de privacidad de tu navegador. Si borras el token, es posible que la comprobación de seguridad se repita.'},
    ],
  },
];

const en: Documents = [
  {
    intro: 'This notice identifies the operator of patchsre.com and governs use of its public website under Article 10 of Spanish Law 34/2002 (LSSI-CE).',
    sections: [
      {title: 'Scope of the website', text: 'This website introduces Patch by NimboxSRE, an inventory and patch management service for Linux and Windows servers, with different coverage by operating system. The website is for information. Visiting it or requesting a demo does not sign you up for a paid plan. Use of the dashboard and any purchase are governed by the applicable service terms.'},
      {title: 'Content and links', text: 'Names, logos and content are protected by their respective owners’ rights. Links to other sites are provided for reference; check the terms that apply at each destination.'},
    ],
  },
  {
    intro: 'This policy explains how we process data when you browse patchsre.com or contact us by email. It does not cover the Patch dashboard or server inventory data submitted to the service.',
    sections: [
      {title: 'Enquiries, demos and access requests', text: 'If you email us, we process your address, any identifying details you provide and the content of your message. We use this information to answer your enquiry, arrange a demo or handle your access request. The legal basis is taking steps at your request before entering a contract when you request the service (GDPR Art. 6(1)(b)), or our legitimate interest in responding to business enquiries in other cases (Art. 6(1)(f)). Providing this data is voluntary, but we need a way to contact you to respond.'},
      {title: 'Browsing and security', text: 'Website infrastructure may process your IP address, the date and time and request information. The NimWAF script sends visit information such as the URL, referrer, language, time zone, screen size and automation signals. The purpose is to monitor traffic and detect automated or abusive activity. The legal basis for security processing is our legitimate interest in protecting site availability and integrity (GDPR Art. 6(1)(f)), without prejudice to the separate rules on browser storage.'},
      {title: 'Recipients and retention', text: 'GitHub Pages, Cloudflare and NimWAF help deliver and protect the website. The email provider handles delivery and management of messages. Data may also be disclosed to authorities where required by law. Messages are retained while we handle your request and, where applicable, for as long as needed to meet legal obligations or handle claims. Technical logs are retained according to the operational and security periods of the services that generate them.'},
      {title: 'Your rights', text: 'Where applicable, you can request access, rectification, erasure, restriction, portability or object to processing by emailing the address above. You can also lodge a complaint with the supervisory authority.', link: {...aepd, label: 'Spanish Data Protection Agency'}},
    ],
  },
  {
    intro: 'This policy applies to the public website at patchsre.com. The Patch dashboard and linked sites may have their own policies.',
    sections: [
      {title: 'Cookies and local storage', text: 'The site does not set advertising cookies. NimWAF may keep a verification token in your browser’s local storage to recognise an earlier security check. This is not a cookie; it may remain in your browser until site data is cleared.'},
      {title: 'How to clear storage', text: 'You can clear data for patchsre.com in your browser’s privacy settings. If you clear the token, the security check may run again.'},
    ],
  },
];

export const legalDocuments = {es, en};
