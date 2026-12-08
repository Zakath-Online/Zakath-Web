export interface FaqItem {
  question: string;
  answer: string;
}

/** Questions about the platform. Religious questions belong with qualified scholars. */
export const FAQ: readonly FaqItem[] = [
  {
    question: 'Can I use Zakath Online to calculate my Zakat today?',
    answer:
      'Not yet. The calculator is a development preview. It records and totals your entries, but it will not produce a Zakat amount until a calculation methodology has completed scholarly review. For your Zakat this year, please consult a qualified scholar or a trusted local Zakat institution.',
  },
  {
    question: 'Which school of thought or methodology does the calculator follow?',
    answer:
      'None is assumed. Scholars differ on several questions, such as the nisab basis, how certain assets are valued and which debts may be deducted. Zakath Online is designed to support more than one documented methodology and to tell you clearly which one a result uses.',
  },
  {
    question: 'Who reviews the methodologies?',
    answer:
      'Methodologies are documented in the open, in the Zakath-Methodologies repository, and follow a published review process. A methodology is marked "approved" only after a documented scholarly review. No methodology has reached that stage yet, and we will not claim endorsements we do not have.',
  },
  {
    question: 'Is my financial information stored or shared?',
    answer:
      'In this preview, your entries are processed entirely in your browser. They are not sent to our servers or stored by us, and they are lost when you close or reload the page.',
  },
  {
    question: 'Is Zakath Online free?',
    answer:
      'Yes. It is an open-source, community project. The code is licensed under Apache-2.0 and original content under CC BY 4.0.',
  },
  {
    question: 'Does Zakath Online collect or distribute Zakat?',
    answer:
      'No. Zakath Online provides calculation and learning tools only. It does not collect, hold or distribute any funds.',
  },
  {
    question: 'How can I help?',
    answer:
      'Developers, designers, translators, researchers and scholars are all welcome. See the About page or the contribution guide on GitHub to get started.',
  },
];
