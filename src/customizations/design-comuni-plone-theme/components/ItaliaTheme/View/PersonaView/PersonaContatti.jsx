/*
 * CUSTOMIZATION
 * Originale: https://github.com/RedTurtle/design-comuni-plone-theme/blob/b4c657c7a1caecd97429567651218398c4863a57/src/components/ItaliaTheme/View/PersonaView/PersonaContatti.jsx
 * Allineato a: design-comuni-plone-theme 13.x (invariato rispetto a 12.15.0 nel punto customizzato)
 *
 * Modifiche introdotte:
 * - validazione per evitare errori in caso di contatti non validi o vuoti
 * - usa ContactsCardPerson al posto di ContactsCard (v3)
 * - supporta entrambi i formati di contact_info restituiti da design.plone.ctgeneric
 *   (lista di liste fino alla 1.0.7, lista semplice dalla 1.0.8)
 */

import React from 'react';
import { defineMessages, useIntl } from 'react-intl';
import { RichTextSection } from 'design-comuni-plone-theme/components/ItaliaTheme/View';

import ContactsCardPerson from 'volto-io-comune-v2/components/ItaliaTheme/View/Commons/ContactsCardPerson';

const messages = defineMessages({
  contacts: {
    id: 'contacts',
    defaultMessage: 'Contatti',
  },
});

const PersonaContatti = ({ content }) => {
  const intl = useIntl();

  // design.plone.ctgeneric returns a list of lists up to 1.0.7 and a flat list
  // since 1.0.8: flatten to support both, then skip missing or empty contacts.
  const contacts = Array.isArray(content?.contact_info)
    ? content.contact_info
        .flat()
        .filter(
          (contact) =>
            Array.isArray(contact?.value_punto_contatto) &&
            contact.value_punto_contatto.length > 0,
        )
    : [];

  return contacts.length > 0 ? (
    <RichTextSection
      title={intl.formatMessage(messages.contacts)}
      tag_id="contacts"
    >
      {contacts.map((contact, index) => (
        <ContactsCardPerson contact={contact} key={contact['@id'] ?? index} />
      ))}
    </RichTextSection>
  ) : null;
};

export default PersonaContatti;
