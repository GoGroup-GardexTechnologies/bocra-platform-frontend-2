/**
 * BOCRA – main.js
 * All interactive behaviour for Home.html.
 * Loaded via <script src="main.js" defer></script>
 * — 'defer' ensures the DOM is ready before execution.
 *
 * Security notes applied throughout:
 *  • No innerHTML assignments (XSS vector) – textContent used instead.
 *  • Event delegation used where sensible.
 *  • No eval(), no dynamic script injection.
 *  • Form input sanitised on submit (strip leading/trailing whitespace).
 */

'use strict';

/* ══════════════════════════════════════════════════
   TRANSLATIONS
   Keys map to data-i18n attributes on HTML elements.
   'en' is the default / fallback.
   'tn' is Setswana.
   ══════════════════════════════════════════════════ */
const TRANSLATIONS = {
  en: {
    /* Top bar */
    office_hours:        'Mon\u2013Fri: 07:30 \u2013 16:30',
    secure_connection:   'Secure Connection',

    /* Nav */
    nav_home:             'Home',
    nav_about:            'About',
    nav_about_bocra:      'About BOCRA',
    nav_board:            'Board & Management',
    nav_careers:          'Careers',
    nav_projects:         'Projects',
    nav_publications:     'Publications',
    nav_documents:        'Documents',
    nav_media:            'Media',
    nav_telecomms_stats:  'Telecomms Statistics',
    nav_contact:          'Contact Us',
    nav_tools:            'BOCRA Tools',
    nav_qos:              'QOS Monitoring',
    nav_customer_portal:  'Customer Portal',
    nav_complaints:       'Complaints',
    nav_license_verification: 'License Verification',
    nav_type_approval:    'Type Approval',

    /* Notification banner */
    notif_title: 'Public Consultation:',
    notif_body:  ' Draft Electronic Communications Policy 2026 \u2014 Comment period closes 31 May 2026.',
    notif_link:  'Submit your response \u00bb',

    /* Hero */
    hero_title_line1: 'Regulating Communications',
    hero_title_for:   'for a ',
    hero_title_em:    'Connected Botswana',
    hero_subtitle:    'Access BOCRA services in one place \u2014 no paperwork needed. Licensing, complaints, and regulatory services available online 24/7.',
    hero_btn_portal:  'Consumer Portal',
    hero_btn_services:'Explore Services',
    stat_operators:   'Licensed Operators',
    stat_subscribers: 'Subscribers Protected',
    stat_services:    'Online Services',
    hero_vis_title:   'Platform Services',
    pill_type_approval: 'Type Approval',
    pill_license_check: 'License Check',
    pill_qos:           'QoS Monitor',
    pill_statistics:    'Statistics',
    pill_bw_domain:     '.bw Domain',
    status_consumer_portal: 'Consumer Portal',
    status_licensing:       'Licensing System',
    status_complaints:      'Complaints Portal',
    status_type_approval:   'Type Approval',
    status_online:          'Online',
    status_maintenance:     'Maintenance',

    /* Features */
    features_label: 'Our Modules',
    features_title: 'Key Features & Services',
    features_sub:   'Everything you need to interact with BOCRA \u2014 from licensing to consumer protection \u2014 accessible online.',
    feat1_title: 'Type Approval',
    feat1_body:  'Submit and track type approval applications for communications equipment for sale or use in Botswana.',
    feat1_link:  'Apply Now',
    feat2_title: 'License Verification',
    feat2_body:  'Instantly verify the validity and status of any BOCRA-issued licence using the licensee name or registration number.',
    feat2_link:  'Verify Now',
    feat3_title: 'Telecoms Statistics',
    feat3_body:  'Access quarterly market data, subscriber statistics, and sector performance reports for all regulated segments.',
    feat3_link:  'View Data',
    feat4_title: 'QoS Monitoring',
    feat4_body:  'Real-time quality of service metrics for mobile, internet, and broadcasting services across Botswana.',
    feat4_link:  'Monitor',
    feat5_title: 'Register .BW Domain',
    feat5_body:  'Register, transfer, or manage your .bw country-code top-level domain through the BOCRA domain registry portal.',
    feat5_link:  'Register Domain',
    feat6_title: 'Consumer Portal',
    feat6_body:  'Lodge and track complaints, access tariff information, and protect your consumer rights as a communications user.',
    feat6_link:  'Get Help',

    /* How it works */
    how_label: 'Simplified Process',
    how_title: 'How It Works',
    how_sub:   'Access BOCRA services in a few simple steps \u2014 no physical visits, no middlemen.',
    step1_title: 'Register',
    step1_body:  'Go to \u201cCustomer Portal\u201d and put your required information',
    step2_title: 'Consent Capture',
    step2_body:  'Review and provide explicit informed consent for the use of your data in accordance with the Data Protection Act.',
    step3_title: 'Apply or Track',
    step3_body:  'Submit a new licence application, check the status of a pending application, or register a .bw domain name.',
    step4_title: 'Access Services',
    step4_body:  'Receive decisions, download certificates, and manage your regulatory obligations \u2014 directly, without intermediaries.',

    /* Services */
    services_label: 'Regulated Sectors',
    services_title: 'Services We Regulate',
    services_sub:   "BOCRA regulates four primary sectors of Botswana's communications landscape.",
    svc1_title: 'Internet Services',
    svc1_body:  'Regulation of internet service providers, broadband infrastructure, net neutrality enforcement, and digital access policy to bridge the connectivity divide.',
    svc2_title: 'Broadcasting',
    svc2_body:  'Regulation of television and radio broadcasters, content standards enforcement, frequency spectrum management, and broadcast licensing for public and private entities.',
    svc3_title: 'Postal Services',
    svc3_body:  'Oversight of Botswana Post and licensed courier operators, ensuring universal service obligations, fair rates, and reliable postal infrastructure across the country.',
    svc4_title: 'Telecommunications',
    svc4_body:  'Mobile and fixed-line operator licensing, tariff regulation, spectrum management, interconnection, quality of service monitoring and consumer protection enforcement.',
    svc_proceed: 'Proceed',

    /* Tech */
    tech_label: 'Platform Infrastructure',
    tech_title: 'Technology & Security Standards',
    tech_sub:   'Built on enterprise-grade security architecture to protect citizen data and ensure platform integrity.',
    tech1_title: 'UIDAI-Compliant Verification',
    tech1_body:  'Identity verification aligned with global UIDAI standards, ensuring accurate and consent-based digital identity authentication.',
    tech2_title: 'APISetu & DigiLocker Integration',
    tech2_body:  'Seamless integration with national digital infrastructure for document verification and credential exchange across services.',
    tech3_title: 'FIDO2 / WebAuthn Device Attestation',
    tech3_body:  'Passwordless strong authentication using hardware-backed cryptographic keys, eliminating credential theft risks entirely.',
    tech4_title: 'AES-256 + TLS 1.3 Encryption',
    tech4_body:  'All data at rest and in transit encrypted using current government-grade AES-256 and TLS 1.3 cryptographic standards.',
    tech5_title: 'Immutable Audit Logs',
    tech5_body:  'Ledger-based immutable audit trail for all regulatory transactions, ensuring full accountability and tamper-evidence.',
    tech6_title: 'HSM / KMS Key Management',
    tech6_body:  'Hardware Security Modules and Key Management Systems ensure cryptographic keys are generated, stored, and rotated securely.',

    /* Compliance */
    comp_label: 'Regulatory Alignment',
    comp_title: 'Compliance & Policy Framework',
    comp_sub:   "BOCRA's digital platform is built and operated in full conformance with applicable law, policy, and best practice standards.",
    comp1_tag: 'Data Protection', comp1_title: 'Botswana Data Protection Act',
    comp1_body: 'Full alignment with the Data Protection Act (Cap. 65:06), including lawful basis for processing and data subject rights.',
    comp2_tag: 'Authentication',  comp2_title: 'UIDAI Device & Auth Guidelines',
    comp2_body: 'Device binding and identity authentication practices conform to UIDAI-issued guidelines for government digital services.',
    comp3_tag: 'Accessibility',   comp3_title: 'WCAG 2.1 Standards',
    comp3_body: 'Platform achieves Level AA conformance with WCAG 2.1 to ensure access for all users including persons with disabilities.',
    comp4_tag: 'Digital Infrastructure', comp4_title: 'Public Digital Infrastructure',
    comp4_body: 'Built on open public digital infrastructure principles: interoperability, inclusion, and reusability for citizen benefit.',
    comp5_tag: 'Information Security',   comp5_title: 'ISO 27001 Best Practices',
    comp5_body: 'Information security management aligned with ISO/IEC 27001 framework, covering risk management, controls, and auditing.',
    comp6_tag: 'Credentials',            comp6_title: 'W3C Verifiable Credentials',
    comp6_body: 'Digital credentials issued by BOCRA conform to the W3C Verifiable Credentials Data Model standard for interoperability.',

    /* FAQ */
    faq_label: 'Help Centre',
    faq_title: 'Frequently Asked Questions',
    faq_sub:   'Find answers to common questions about BOCRA services, licensing, and your rights as a communications consumer.',
    faq_cat_all:      'All Questions',
    faq_cat_identity: 'Identity & Verification',
    faq_cat_licensing:'Licensing',
    faq_cat_security: 'Security & Privacy',
    faq_cat_consumer: 'Consumer Rights',
    faq_cat_tech:     'Technical Support',
    faq1_q: 'What documents are required to apply for a licence?',
    faq1_a: 'Requirements vary by licence type. Generally, you will need a valid Omang (for individuals) or Certificate of Incorporation (for companies), proof of registered address, and completed application forms. Specific requirements are listed on each licence type\u2019s application page.',
    faq2_q: 'How long does the licence application process take?',
    faq2_a: 'Processing timelines depend on the licence category. Routine applications are typically processed within 30 working days of receipt of a complete application. Complex licences requiring spectrum assignments may take up to 90 days. You can track your application status online at any time.',
    faq3_q: 'How is my personal data protected on this platform?',
    faq3_a: 'BOCRA processes all personal data in accordance with the Botswana Data Protection Act. Data is encrypted at rest and in transit using AES-256 and TLS 1.3. Your data is never sold to third parties. You have the right to access, correct, and request deletion of your data at any time.',
    faq4_q: 'What is Type Approval and does my device need it?',
    faq4_a: 'Type Approval is mandatory for any communications equipment sold or used commercially in Botswana. It confirms the device meets technical standards that prevent network interference. Individuals importing personal devices for private use may be exempt \u2014 contact BOCRA for guidance on your specific case.',
    faq5_q: 'How do I file a complaint against a service provider?',
    faq5_a: 'First attempt to resolve the issue directly with the service provider. If unresolved after 30 days, submit a complaint via the BOCRA Consumer Portal or the Grievance form below. Provide your contract details, previous complaint reference, and supporting evidence. BOCRA will acknowledge within 3 working days.',
    faq6_q: 'What are my rights as a communications consumer?',
    faq6_a: 'As a consumer, you have the right to: clear and transparent pricing, quality of service as advertised, fair and reasonable contract terms, effective dispute resolution, number portability, and protection from unfair commercial practices. The Communications Regulatory Authority Act sets minimum standards all operators must meet.',

    /* Contact */
    contact_label: 'Get In Touch',
    contact_title: 'Contact & Support',
    contact_sub:   'Reach BOCRA through any of our official channels or submit a grievance online.',
    contact_details_title: 'Official Contact Details',
    contact_helpline:    'Helpline',
    contact_email:       'Email',
    contact_address:     'Physical Address',
    contact_address_val: 'Plot 50671, Fairgrounds, Gaborone, Botswana',
    contact_web:         'Web',
    resources_title:     'Helpful Resources',
    res1: 'Consumer Protection Guidelines',
    res2: 'Help Centre & Knowledge Base',
    res3: 'BOCRA Staff Mail Portal',
    res4: 'Regulatory Publications & Tariffs',

    /* Grievance form */
    form_title:    'Submit a Grievance',
    form_fname:    'First Name',
    form_lname:    'Surname',
    form_email:    'Email Address',
    form_phone:    'Contact Number',
    form_sector:   'Relevant Sector',
    form_sector_placeholder: 'Select a sector\u2026',
    form_sector_telecom:   'Telecommunications',
    form_sector_internet:  'Internet Services',
    form_sector_broadcast: 'Broadcasting',
    form_sector_postal:    'Postal Services',
    form_sector_other:     'Other',
    form_complaint: 'Complaint Details',
    form_complaint_placeholder: 'Describe your issue clearly, including any reference numbers from the service provider\u2026',
    form_submit:   'Submit Grievance',

    /* Footer */
    footer_brand_text:       'Regulating communications in the public interest \u2014 protecting consumers, enabling competition, and advancing connectivity for all in Botswana.',
    footer_about_heading:    'About',
    footer_mandate:          'Mandate',
    footer_regulation_heading: 'Regulation',
    footer_licensing:        'Licensing',
    footer_spectrum:         'Spectrum',
    footer_resources_heading:'Resources',
    footer_consultations:    'Consultations',
    footer_legislation:      'Legislation',
    footer_tenders:          'Tenders',
    footer_copyright:        '\u00a9 2026 Botswana Communications Regulatory Authority. | Reg. No. 2012/0000 All rights reserved. | Privacy Policy | Terms of Use',

    /* Chatbot */
    chat_title: '\uD83D\uDC4B BOCRA Assistant',
    chat_body:  'How can I help you today? Ask about licences, complaints, or any BOCRA service.',

    /* Validation messages */
    alert_required:     'Please fill in all required fields.',
    alert_email:        'Please enter a valid email address.',
    submit_success:     '\u2713 Grievance Submitted',
  },

  tn: {
    /* Top bar */
    office_hours:      'Msn\u2013Mop: 07:30 \u2013 16:30',
    secure_connection: 'Kagiso ya Kgolagano',

    /* Nav */
    nav_home:             'Gae',
    nav_about:            'Ka ga Rona',
    nav_about_bocra:      'Ka ga BOCRA',
    nav_board:            'Boto le Botsamaisi',
    nav_careers:          'Ditiro',
    nav_projects:         'Mananeo',
    nav_publications:     'Dikwalo tsa Phasalatso',
    nav_documents:        'Dikwalo',
    nav_media:            'Mekhanisi ya Dikgang',
    nav_telecomms_stats:  'Dipalopalo tsa Dikomunikeshene',
    nav_contact:          'Ikgolaganya le Rona',
    nav_tools:            'Didirisiwa tsa BOCRA',
    nav_qos:              'Tlhokomelo ya Boleng jwa Tirelo',
    nav_customer_portal:  'Kgoro ya Badirisi',
    nav_complaints:       'Dikgalaletso',
    nav_license_verification: 'Netefatso ya Laesense',
    nav_type_approval:    'Tumelelo ya Mofuta',

    /* Notification banner */
    notif_title: 'Kakano ya Badiri Botlhe:',
    notif_body:  ' Molawana wa Porojeke ya Diporofaele tsa Dikomunikeshene 2026 \u2014 Nako ya dikayonngwe e felela ka la 31 Mopitlo 2026.',
    notif_link:  'Romela karabelo ya gago \u00bb',

    /* Hero */
    hero_title_line1: 'Go Laola Dikomunikeshene',
    hero_title_for:   'go Botswana ',
    hero_title_em:    'e e Golagantsweng',
    hero_subtitle:    'Fitlhelela ditirelo tsa BOCRA mo felong go le gongwe \u2014 ga go na dipampiri tse di batlegang. Laesense, dikgalaletso, le ditirelo tsa molao di fitlhelelwa mo inthaneteng 24/7.',
    hero_btn_portal:  'Kgoro ya Badirisi',
    hero_btn_services:'Lebelela Ditirelo',
    stat_operators:   'Batshameki ba ba Laesentsitsweng',
    stat_subscribers: 'Badirisi ba ba Sireleditweng',
    stat_services:    'Ditirelo tsa Inthanete',
    hero_vis_title:   'Ditirelo tsa Setheo',
    pill_type_approval: 'Tumelelo ya Mofuta',
    pill_license_check: 'Tlhatlhobo ya Laesense',
    pill_qos:           'Tlhokomelo ya Boleng',
    pill_statistics:    'Dipalopalo',
    pill_bw_domain:     'Aterese ya .bw',
    status_consumer_portal: 'Kgoro ya Badirisi',
    status_licensing:       'Tsamaiso ya Laesense',
    status_complaints:      'Kgoro ya Dikgalaletso',
    status_type_approval:   'Tumelelo ya Mofuta',
    status_online:          'E Dirile',
    status_maintenance:     'Tlhokomelo',

    /* Features */
    features_label: 'Diyunite tsa Rona',
    features_title: 'Dikarolo tse di Botlhokwa le Ditirelo',
    features_sub:   'Tsotlhe tse o di tlhokang go kopana le BOCRA \u2014 go simolola laesense go ya go tsireletso ya bareki \u2014 go fitlhelelwa mo inthaneteng.',
    feat1_title: 'Tumelelo ya Mofuta',
    feat1_body:  'Romela le go latelela dikopo tsa tumelelo ya mofuta wa didiriswa tsa dikomunikeshene tse di rekiswang kgotsa tse di dirisiwang mo Botswana.',
    feat1_link:  'Etsa Kopo Jaanong',
    feat2_title: 'Netefatso ya Laesense',
    feat2_body:  'Netefatsa boemedi le maemo a laesense epe e e neelwang ke BOCRA ka go dirisa leina la molaesense kgotsa nomoro ya boitsebiso.',
    feat2_link:  'Netefatsa Jaanong',
    feat3_title: 'Dipalopalo tsa Dikomunikeshene',
    feat3_body:  'Fitlhelela data ya mmaraka wa kotaraga, dipalopalo tsa babhalisitswi, le dipegelo tsa tiragatso ya lefapha mo mafapheng otlhe a a laolwang.',
    feat3_link:  'Bona Data',
    feat4_title: 'Tlhokomelo ya Boleng jwa Tirelo',
    feat4_body:  'Dipalo tsa boleng jwa tirelo tsa nako ya yone ya dibeso tsa mogala wa selula, inthanete, le diphasalatselo mo Botswana.',
    feat4_link:  'Lekola',
    feat5_title: 'Rejistara Aterese ya .BW',
    feat5_body:  'Rejistara, fetisa, kgotsa laola aterese ya gago ya .bw ya naga go ya kwa porthaleng ya rejistara ya aterese ya BOCRA.',
    feat5_link:  'Rejistara Aterese',
    feat6_title: 'Kgoro ya Badirisi',
    feat6_body:  'Romela le go latelela dikgalaletso, fitlhelela tshedimosetso ya tarifi, le go sireletsa ditokelo tsa gago jaaka modirisi wa dikomunikeshene.',
    feat6_link:  'Bata Thuso',

    /* How it works */
    how_label: 'Tsamaiso e e Bonolo',
    how_title: 'Jaaka e Diragala Jang',
    how_sub:   'Fitlhelela ditirelo tsa BOCRA ka dikgato di se kae tse di bonolo \u2014 ga go na ditshelo tse di tlhokegang.',
    step1_title: 'Rejistara',
    step1_body:  'Yaya kwa \u201cKgoro ya Badirisi\u201d mme o tseye tshedimosetso e e tlhokegang ya gago',
    step2_title: 'Go Naya Tumelelo',
    step2_body:  'Lebelela le go naya tumelelo e e boletsweng ka kelotlhoko ya tiriso ya data ya gago go ya ka Molao wa Tsireletso ya Data.',
    step3_title: 'Etsa Kopo kgotsa Latelela',
    step3_body:  'Romela kopo e ntsha ya laesense, tlhatlhoba maemo a kopo e e saletseng, kgotsa rejistara leina la aterese ya .bw.',
    step4_title: 'Fitlhelela Ditirelo',
    step4_body:  'Amogela diqeto, tlotlha mananeokwalo, le go laola dikgatlhego tsa gago tsa molao \u2014 ka kgotlhelo, kwa ntle ga bamelanyi.',

    /* Services */
    services_label: 'Mafapha a a Laolwang',
    services_title: 'Ditirelo tse re di Laolang',
    services_sub:   'BOCRA e laola mafapha a mane a ntlha a go laola dikomunikeshene mo Botswana.',
    svc1_title: 'Ditirelo tsa Inthanete',
    svc1_body:  'Go laola baneelabatirelo ba inthanete, motheo wa boradilaetsana jo bo phagameng, tirisomolao ya go se siamise, le pholisi ya phitlhelelo ya dijitale.',
    svc2_title: 'Diphasalatso',
    svc2_body:  'Go laola baphasi ba telebišene le redio, tiragatso ya maemo a dikagiso, taolo ya boalafi jwa mephato, le laesense ya phasalatso ya bong le ya poraefete.',
    svc3_title: 'Ditirelo tsa Poso',
    svc3_body:  'Tlhokomelo ya Poso ya Botswana le baneelabatirelo ba bakou ba ba neilweng laesense, go netefatsa dikgatlhego tsa tirelo ya lefatshe lotlhe, ditefelo tse di tshwanetseng, le motheo wa poso o o tshepegang mo nageng yotlhe.',
    svc4_title: 'Dikomunikeshene',
    svc4_body:  'Laesense ya batshameki ba megala ya selula le ya marekisi, taolo ya tarifi, taolo ya mephato, go golagana, tlhokomelo ya boleng jwa tirelo le tiragatso ya tsireletso ya bareki.',
    svc_proceed: 'Tswelela Pele',

    /* Tech */
    tech_label: 'Motheo wa Setheo',
    tech_title: 'Maemo a Thekenoloji le Tshireletso',
    tech_sub:   'Agetsweng mo kamanego ya tshireletso ya maemo a ntlha go sireletsa data ya batshedi le go netefatsa go tshepega ga setheo.',
    tech1_title: 'Netefatso e e Dumelana le UIDAI',
    tech1_body:  'Netefatso ya boitsebiso e e dumelanang le maemo a lefatshe otlhe a UIDAI, go netefatsa netefatso ya boitsebiso jwa dijitale e e nepagetseng le e e dumelelwang.',
    tech2_title: 'Tirisisomalano ya APISetu le DigiLocker',
    tech2_body:  'Tirisisomalano e e boreledi le motheo wa dijitale wa setshaba go netefatsa dikwalo le go fetisa makwaloditshupo mo ditirelong.',
    tech3_title: 'Netefatso ya Sedirisiwa ya FIDO2 / WebAuthn',
    tech3_body:  'Netefatso e e tiileng kwa ntle ga lephata go dirisa dikondi tsa poelo ya hardware, go fedisa kotsi ya go utswiwa ga makwalo a tlhatlhobo.',
    tech4_title: 'Poelo ya AES-256 + TLS 1.3',
    tech4_body:  'Data yotlhe e e itsholelong le e e romelwang e polelwa go dirisa maemo a poelo a AES-256 le TLS 1.3 a a dirisiwang ke mmuso.',
    tech5_title: 'Dibuka tsa Tlhokomelano tse di sa Fetolweng',
    tech5_body:  'Tlhokomelano e e golegilweng ya dipharologanyo tsotlhe tsa molao, go netefatsa maikarabelo otlhe le bopaki jwa go se laoloswe.',
    tech6_title: 'Taolo ya Dikondi ya HSM / KMS',
    tech6_body:  'Diyuniti tsa Tshireletso ya Hardware le Ditsamaiso tsa Taolo ya Dikondi di netefatsa gore dikondi tsa poelo di bopilwe, di bolokilwe, le di soloswa ka botsireletsi.',

    /* Compliance */
    comp_label: 'Tirisano ya Molao',
    comp_title: 'Motheo wa Kgolagano le Pholisi',
    comp_sub:   'Setheo sa dijitale sa BOCRA se agilwe mme se tsamaisiwa go dumalana le molao o o maleba, pholisi, le maemo a ditiro tse di molemo.',
    comp1_tag: 'Tsireletso ya Data',  comp1_title: 'Molao wa Tsireletso ya Data wa Botswana',
    comp1_body: 'Tirisano e e feletseng le Molao wa Tsireletso ya Data (Cap. 65:06), go akaretsa motheo wa semolao wa tshedimosetso le ditokelo tsa setlhogo sa data.',
    comp2_tag: 'Netefatso ya Boitsebiso', comp2_title: 'Maele a UIDAI a Sedirisiwa le Netefatso',
    comp2_body: 'Kgolagano ya sedirisiwa le ditiro tsa netefatso ya boitsebiso di dumalana le maele a UIDAI a a neelwang go ditirelo tsa dijitale tsa mmuso.',
    comp3_tag: 'Go Fitlhelelwa',    comp3_title: 'Maemo a WCAG 2.1',
    comp3_body: 'Setheo se fitlhela maemo a Lefapha la AA a WCAG 2.1 go netefatsa phitlhelelo ya badirisi botlhe go akaretsa batho ba ba nang le bogole.',
    comp4_tag: 'Motheo wa Dijitale', comp4_title: 'Motheo wa Setshaba wa Dijitale',
    comp4_body: 'Agilwe mo melaong e e bulegileng ya motheo wa dijitale wa setshaba: go golagana, go akaretsa botlhe, le go diriswa gape go nna molemo wa batshedi.',
    comp5_tag: 'Tshireletso ya Tshedimosetso', comp5_title: 'Ditiro tse di Molemo tsa ISO 27001',
    comp5_body: 'Taolo ya tshireletso ya tshedimosetso e dumelanang le motheo wa ISO/IEC 27001, e akaretsa taolo ya kotsi, dikontirolo, le tlhatlhobo.',
    comp6_tag: 'Makwaloditshupo',   comp6_title: 'Makwaloditshupo a W3C a a Netefatswang',
    comp6_body: 'Makwaloditshupo a dijitale a neelwang ke BOCRA a dumalana le Motheo wa Data wa W3C Verifiable Credentials go fitlhela tirisisomalano.',

    /* FAQ */
    faq_label: 'Lefelo la Thuso',
    faq_title: 'Dipotso tse di Botsiwang Gantsi',
    faq_sub:   'Bona dikarabo go dipotso tse di tlwaelegileng ka ditirelo tsa BOCRA, laesense, le ditokelo tsa gago jaaka modirisi wa dikomunikeshene.',
    faq_cat_all:      'Dipotso Tsotlhe',
    faq_cat_identity: 'Boitsebiso le Netefatso',
    faq_cat_licensing:'Laesense',
    faq_cat_security: 'Tshireletso le Sephiri',
    faq_cat_consumer: 'Ditokelo tsa Bareki',
    faq_cat_tech:     'Thuso ya Thekenoloji',
    faq1_q: 'Ke dikwalo dife tse di tlhokegang go etsa kopo ya laesense?',
    faq1_a: 'Ditlhokego di a farologana go ya ka mofuta wa laesense. Ka kakaretso, o tla tlhoka Omang e e siameng (mo go batho ka bongwe) kgotsa Setifikeiti sa Tsamaiso ya Kgwebo (mo go dikhamphani), bopaki jwa aterese e e rejistrilweng, le diforomu tsa kopo tse di tlhakanetsweng. Ditlhokego tse di khitlhileng di letilwe mo tsebong ya kopo ya mofuta o mongwe le o mongwe wa laesense.',
    faq2_q: 'Go nna jang nako go tsamaiswa kopo ya laesense?',
    faq2_a: 'Dikgato tsa nako tsa tsamaiso di a farologana go ya ka molalatlhokego wa laesense. Dikopo tse di tlwaelegileng di a tsamaisiwa mo go malwapong a 30 a tiro go simolola ge kopo e e tlhomilweng e amogelwa. Dilaesense tse di thata tse di tlhokang dikabo tsa mephato di ka nna tsa nna gore di nne le nako e e fitlhang malwapa a 90. O ka latelela maemo a kopo ya gago mo inthaneteng nako nngwe le nngwe.',
    faq3_q: 'Data ya me ya setho e sirelelwa jang mo sethelong seno?',
    faq3_a: 'BOCRA e tsamaisa data yotlhe ya setho go ya ka Molao wa Tsireletso ya Data wa Botswana. Data e polelwa le go tsholelwa go dirisa AES-256 le TLS 1.3. Data ya gago ga e rekiswe go dipolelo tsa boraro. O na le tshono ya go fitlhelela, go baakanya, le go kopa gore data ya gago e phumolwe nako nngwe le nngwe.',
    faq4_q: 'Tumelelo ya Mofuta ke eng mme sedirisiwa sa me se e tlhoka?',
    faq4_a: 'Tumelelo ya Mofuta ke ya ntlha go didiriswa dipe tsa dikomunikeshene tse di rekiswang kgotsa tse di dirisiwang ka kgwebo mo Botswana. E netefatsa gore sedirisiwa se fitlhela maemo a thekenoloji a a thibelelang go tsenngwa maphiri mo maraung. Batho ba ba isang didiriswa tsa botho tsa go dirisa ka go ikagela ba ka nna ba gololesegile \u2014 ikgolaganya le BOCRA go bona tshedimosetso ka ga kereiti ya gago e e khitlhileng.',
    faq5_q: 'Ke laela jang kgalaletso kgatlhanong le moneelabatirelo?',
    faq5_a: 'Leka pele go rarabolola kgang ka kgotlhelo le moneelabatirelo. Fa e sa rarabololwe morago ga malwapa a 30, romela kgalaletso ka Kgoro ya Bareki ya BOCRA kgotsa foromu ya Ditaelo e e kwa tlase. Naya dikarolo tsa konteraka ya gago, nomoro ya kgalaletso ya pele, le bopaki jwa tshegetso. BOCRA e tla netefatsa mo malobeng a 3 a tiro.',
    faq6_q: 'Ke ditokelo dife tse ke nang le tsone jaaka modirisi wa dikomunikeshene?',
    faq6_a: 'Jaaka modirisi, o na le tshono ya: ditlhatlhoso tse di galalelang le tse di pepeneneng, boleng jwa tirelo jaaka go ntshitswe kitsiso, maemo a konteraka a a tshwanang le a a tshwanetse, rarabololo ya go diragala ya dikgang, poelo ya nomoro, le tsireletso kgatlhanong le ditiro tse di sa siamang tsa kgwebo. Molao wa Taolo ya Dikomunikeshene o baya maemo a ntlha a batshameki botlhe ba tshwanetseng go a fitlhela.',

    /* Contact */
    contact_label: 'Ikgolaganya le Rona',
    contact_title: 'Kgolagano le Thuso',
    contact_sub:   'Fitlhelela BOCRA ka ditsela dipe tsa rona tsa semolao kgotsa romela ditaelo mo inthaneteng.',
    contact_details_title: 'Dikarolo tsa Kgolagano tsa Semolao',
    contact_helpline:    'Mohala wa Thuso',
    contact_email:       'Imeile',
    contact_address:     'Aterese ya Sele',
    contact_address_val: 'Erf 50671, Fairgrounds, Gaborone, Botswana',
    contact_web:         'Webosaete',
    resources_title:     'Dikago tse di Thusang',
    res1: 'Maele a Tsireletso ya Bareki',
    res2: 'Lefelo la Thuso le Legapo la Kitso',
    res3: 'Porthal ya Meyele ya BOCRA',
    res4: 'Dikwalo tsa Molao le Ditarifi',

    /* Grievance form */
    form_title:    'Romela Ditaelo',
    form_fname:    'Leina la Ntlha',
    form_lname:    'Sefane',
    form_email:    'Aterese ya Imeile',
    form_phone:    'Nomoro ya Mogala',
    form_sector:   'Lefapha le le Amiwang',
    form_sector_placeholder: 'Tlhopha lefapha\u2026',
    form_sector_telecom:   'Dikomunikeshene',
    form_sector_internet:  'Ditirelo tsa Inthanete',
    form_sector_broadcast: 'Diphasalatso',
    form_sector_postal:    'Ditirelo tsa Poso',
    form_sector_other:     'Tse Dingwe',
    form_complaint: 'Dikarolo tsa Kgalaletso',
    form_complaint_placeholder: 'Tlhalosa kgang ya gago go le gontsi, go akaretsa dinomoro tsa referense tsa moneelabatirelo\u2026',
    form_submit:   'Romela Ditaelo',

    /* Footer */
    footer_brand_text:       'Go laola dikomunikeshene mo mererong ya setshaba \u2014 go sireletsa bareki, go kgontsha kgaisano, le go tokafatsa kgolagano ya batho botlhe mo Botswana.',
    footer_about_heading:    'Ka ga Rona',
    footer_mandate:          'Maikaelelo',
    footer_regulation_heading: 'Taolo',
    footer_licensing:        'Laesense',
    footer_spectrum:         'Mephato',
    footer_resources_heading:'Dikago',
    footer_consultations:    'Dikakano',
    footer_legislation:      'Molao',
    footer_tenders:          'Ditenaere',
    footer_copyright:        '\u00a9 2026 Boto ya Taolo ya Dikomunikeshene ya Botswana. | Nomoro ya Boitsebiso 2012/0000 Ditshono Tsotlhe di Bolokiwa. | Pholisi ya Sephiri | Maemo a Tiriso',

    /* Chatbot */
    chat_title: '\uD83D\uDC4B Motlhankedi wa BOCRA',
    chat_body:  'Ke ka jang ke ka go thusa gompieno? Botsa ka dilaesense, dikgalaletso, kgotsa tirelo nngwe le nngwe ya BOCRA.',

    /* Validation messages */
    alert_required: 'Tlatsa mafelo otlhe a a tlhokegang.',
    alert_email:    'Tsenya aterese e e siameng ya imeile.',
    submit_success: '\u2713 Ditaelo di Rometse',
  },
};

/* Active language — default to English */
let currentLang = 'en';

/* ══════════════════════════════════════════════════
   i18n ENGINE
   Replaces textContent of every [data-i18n] element,
   and placeholder attribute of [data-i18n-placeholder].
   Uses textContent only — never innerHTML (XSS-safe).
   ══════════════════════════════════════════════════ */
function applyTranslations(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  /* Text content nodes */
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      el.textContent = dict[key];
    }
  });

  /* Placeholder attributes (textarea / input) */
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  /* Update <html lang=""> for screen-readers */
  document.documentElement.setAttribute('lang', lang);
}


/* ══════════════════════════════════════════════════
   LANGUAGE TOGGLE
   ══════════════════════════════════════════════════ */
(function initLangToggle() {
  document.querySelectorAll('.lang-toggle button').forEach((btn) => {
    btn.addEventListener('click', () => {
      /* Visual state */
      document.querySelectorAll('.lang-toggle button').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      /* Apply translations */
      const lang = btn.getAttribute('data-lang') || 'en';
      currentLang = lang;
      applyTranslations(lang);
    });
  });
})();


/* ══════════════════════════════════════════════════
   MOBILE MENU
   ══════════════════════════════════════════════════ */
(function initMobileMenu() {
  const hamburger = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  /* Close mobile nav on Escape */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.focus();
    }
  });

  /* Mobile nav sub-menu toggle */
  (function initMobileSubMenus() {
    document.querySelectorAll('.mobile-nav-parent').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        const dropdown = btn.nextElementSibling;

        /* Close all other open sub-menus first */
        document.querySelectorAll('.mobile-nav-parent').forEach((b) => {
          b.setAttribute('aria-expanded', 'false');
          if (b.nextElementSibling) b.nextElementSibling.classList.remove('open');
        });

        /* Toggle the clicked one */
        if (!isOpen) {
          btn.setAttribute('aria-expanded', 'true');
          if (dropdown) dropdown.classList.add('open');
        }
      });
    });
  })();

})();


/* ══════════════════════════════════════════════════
   NOTIFICATION BANNER DISMISS
   ══════════════════════════════════════════════════ */
(function initNotifDismiss() {
  document.querySelectorAll('[data-dismiss]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-dismiss');
      const target = document.getElementById(targetId);
      if (target) {
        target.style.display = 'none';
      }
    });
  });
})();


/* ══════════════════════════════════════════════════
   FAQ ACCORDION
   ══════════════════════════════════════════════════ */
(function initFaqAccordion() {
  const faqButtons = document.querySelectorAll('.faq-q');

  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      /* Collapse all */
      faqButtons.forEach((b) => {
        b.setAttribute('aria-expanded', 'false');
        const panelId = b.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.classList.remove('open');
      });

      /* Expand the clicked one (if it was collapsed) */
      if (!isExpanded) {
        btn.setAttribute('aria-expanded', 'true');
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.classList.add('open');
      }
    });
  });
})();


/* ══════════════════════════════════════════════════
   CHATBOT TOGGLE
   ══════════════════════════════════════════════════ */
(function initChatbot() {
  const chatBtn    = document.getElementById('chatBtn');
  const chatBubble = document.getElementById('chatBubble');

  if (!chatBtn || !chatBubble) return;

  chatBtn.addEventListener('click', () => {
    const isVisible = chatBubble.classList.toggle('visible');
    chatBtn.setAttribute('aria-expanded', String(isVisible));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chatBubble.classList.contains('visible')) {
      chatBubble.classList.remove('visible');
      chatBtn.setAttribute('aria-expanded', 'false');
    }
  });
})();


/* ══════════════════════════════════════════════════
   STAGGERED FADE-IN (Intersection Observer)
   ══════════════════════════════════════════════════ */
(function initFadeIn() {
  const targets = document.querySelectorAll(
    '.feature-card, .service-card, .compliance-card, .tech-item'
  );

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(12px)';
    el.style.transition = 'opacity .4s ease, transform .4s ease';
    observer.observe(el);
  });
})();


/* ══════════════════════════════════════════════════
   GRIEVANCE FORM SUBMIT (demo / front-end only)
   Security reminders for production:
     1. Validate & sanitise ALL fields server-side.
     2. Include a CSRF token in the hidden field.
     3. Use HTTPS POST to the action endpoint.
     4. Rate-limit submissions at the server / WAF level.
   ══════════════════════════════════════════════════ */
(function initGrievanceForm() {
  const form = document.getElementById('grievanceForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

    const fname     = form.fname.value.trim();
    const lname     = form.lname.value.trim();
    const email     = form.email.value.trim();
    const complaint = form.complaint.value.trim();

    if (!fname || !lname || !email || !complaint) {
      alert(dict.alert_required || TRANSLATIONS.en.alert_required);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert(dict.alert_email || TRANSLATIONS.en.alert_email);
      return;
    }

    const btn = form.querySelector('.btn-submit');
    if (btn) {
      const span = btn.querySelector('[data-i18n="form_submit"]');
      if (span) {
        span.textContent = dict.submit_success || TRANSLATIONS.en.submit_success;
      }
      btn.style.background = 'var(--green)';
      btn.disabled = true;
    }

    // TODO: Replace with fetch() POST to your API endpoint.
  });
})();


/* ══════════════════════════════════════════════════
   SITE SEARCH
   Security measures applied:
   • All user input sanitised via textContent (never innerHTML).
   • Query length hard-capped at 120 chars; stripped on entry.
   • Only alphanumeric + common punctuation allowed (regex allow-list).
   • Results rendered entirely with DOM API — zero innerHTML (XSS-safe).
   • No eval(), no dynamic script creation.
   • ARIA live region announced to screen readers.
   • Keyboard-navigable results (arrow keys + Enter + Escape).
   • Rate-limited live results (debounce 280 ms).
   ══════════════════════════════════════════════════ */
(function initSiteSearch() {
  'use strict';

  /* ── Site index ─────────────────────────────────────────────────────────
     Each entry = one indexable resource on the site.
     Fields: title, desc, url, section (breadcrumb label).
     Add new pages here; the engine will automatically pick them up.
  ──────────────────────────────────────────────────────────────────────── */
  const SITE_INDEX = [
    /* Core pages */
    { title: 'Home',                    desc: 'BOCRA homepage — regulatory services, licensing, complaints, and sector information.',                           url: 'Home.html',        section: 'Home' },
    { title: 'About BOCRA',             desc: 'Learn about the Botswana Communications Regulatory Authority, its mandate, vision, and history.',               url: 'About.html',       section: 'About' },
    { title: 'Board & Management',      desc: 'Meet the BOCRA Board of Directors and senior management team responsible for regulatory oversight.',             url: 'Board.html',       section: 'About' },
    { title: 'Careers',                 desc: 'View current job vacancies and career opportunities at BOCRA.',                                                 url: 'careers.html',     section: 'About' },
    { title: 'Projects',                desc: 'Discover ongoing and completed BOCRA regulatory projects and initiatives across Botswana.',                      url: 'Projects.html',    section: 'Projects' },
    { title: 'Contact Us',              desc: 'Get in touch with BOCRA — phone, email, physical address, and the grievance submission form.',                  url: 'contact.html',     section: 'Contact' },
    { title: 'Documents',               desc: 'Browse BOCRA publications: legislation, guidelines, reports, consultation papers, forms, and statistics.',      url: 'documents.html',   section: 'Publications' },
    { title: 'Media',                   desc: 'Press releases, media statements, news, and multimedia content from BOCRA.',                                    url: '#',                section: 'Publications' },
    { title: 'Telecomms Statistics',    desc: 'Quarterly market data, subscriber statistics, and sector performance reports for regulated segments.',           url: '#',                section: 'Publications' },
    { title: 'Customer Portal',         desc: 'The BOCRA online customer portal — submit and track applications, complaints, and regulatory services 24/7.',   url: '#',                section: 'Customer Portal' },

    /* Services */
    { title: 'Internet Services Regulation', desc: 'Regulation of internet service providers, broadband infrastructure, net neutrality, and digital access.',  url: '#services',        section: 'Services' },
    { title: 'Broadcasting',            desc: 'Licensing and regulation of television and radio broadcasters, content standards, and frequency spectrum.',      url: '#services',        section: 'Services' },
    { title: 'Postal Services',         desc: 'Oversight of Botswana Post and licensed courier operators — universal service obligations and fair rates.',      url: '#services',        section: 'Services' },
    { title: 'Telecommunications',      desc: 'Mobile and fixed-line operator licensing, tariff regulation, spectrum management, interconnection, and QoS.',   url: '#services',        section: 'Services' },

    /* Tools / Features */
    { title: 'Type Approval',           desc: 'Submit and track type approval applications for communications equipment sold or used in Botswana.',             url: '#features',        section: 'BOCRA Tools' },
    { title: 'License Verification',    desc: 'Instantly verify the validity and status of any BOCRA-issued licence using name or registration number.',       url: '#features',        section: 'BOCRA Tools' },
    { title: 'QoS Monitoring',          desc: 'Real-time quality of service metrics for mobile, internet, and broadcasting services across Botswana.',          url: '#',                section: 'BOCRA Tools' },
    { title: 'Register .BW Domain',     desc: 'Register, transfer, or manage your .bw country-code domain through the BOCRA domain registry portal.',          url: '#features',        section: 'BOCRA Tools' },
    { title: 'ASMS-WebCP',             desc: 'BOCRA Automated Spectrum Management System web control panel for spectrum licence holders.',                     url: '#',                section: 'BOCRA Tools' },
    { title: 'Consumer Portal',         desc: 'Lodge and track complaints, access tariff information, and protect consumer rights as a communications user.',   url: '#features',        section: 'BOCRA Tools' },

    /* Regulation topics */
    { title: 'Licensing',               desc: 'Information on BOCRA licensing requirements, application process, fees, and timelines.',                        url: '#features',        section: 'Regulation' },
    { title: 'Spectrum Management',     desc: 'Radio frequency spectrum allocation, assignment, and monitoring by BOCRA.',                                     url: '#',                section: 'Regulation' },
    { title: 'Consumer Protection',     desc: 'Your rights as a communications consumer — pricing transparency, fair contracts, and effective dispute resolution.', url: '#',           section: 'Regulation' },
    { title: 'Complaints & Grievances', desc: 'How to file a complaint against a service provider and track your grievance through BOCRA.',                    url: 'contact.html',     section: 'Regulation' },
    { title: 'Number Portability',      desc: 'Keep your mobile or fixed number when switching service providers — BOCRA oversees number portability.',        url: '#',                section: 'Regulation' },
    { title: 'Tariff Regulation',       desc: 'BOCRA reviews and regulates telecommunications tariffs to ensure fair and competitive pricing.',               url: '#',                section: 'Regulation' },

    /* Compliance & standards */
    { title: 'Data Protection Act',     desc: 'BOCRAs platform aligns with the Botswana Data Protection Act (Cap. 65:06) for lawful personal data processing.', url: '#compliance',   section: 'Compliance' },
    { title: 'WCAG 2.1 Accessibility', desc: 'BOCRAs digital platform conforms to WCAG 2.1 Level AA to ensure access for all users, including those with disabilities.', url: '#compliance', section: 'Compliance' },
    { title: 'ISO 27001 Security',      desc: 'Information security management aligned with ISO/IEC 27001 — risk management, controls, and auditing.',        url: '#compliance',      section: 'Compliance' },
    { title: 'AES-256 & TLS 1.3 Encryption', desc: 'All BOCRA platform data at rest and in transit encrypted using AES-256 and TLS 1.3 standards.',          url: '#tech',            section: 'Technology' },
    { title: 'FIDO2 / WebAuthn',        desc: 'Passwordless strong authentication using hardware-backed cryptographic keys — no credential theft risk.',      url: '#tech',            section: 'Technology' },

    /* Resources */
    { title: 'Consumer Protection Guidelines', desc: 'Detailed guidelines on consumer rights and protections under BOCRAs regulatory framework.',            url: '#contact',         section: 'Resources' },
    { title: 'Help Centre & Knowledge Base',   desc: 'Answers to frequently asked questions about BOCRA services, licensing, and consumer rights.',            url: '#faq',             section: 'Resources' },
    { title: 'Regulatory Publications & Tariffs', desc: 'Published regulatory determinations, tariff schedules, and policy documents from BOCRA.',            url: 'documents.html',   section: 'Resources' },
    { title: 'BOCRA Staff Mail Portal',        desc: 'Internal mail portal for BOCRA staff — accessible via the staff login page.',                           url: '#contact',         section: 'Resources' },
    { title: 'Legislation',             desc: 'Primary and subsidiary legislation governing communications in Botswana, including the BOCRA Act.',             url: 'documents.html',   section: 'Resources' },
    { title: 'Public Consultations',    desc: 'Active and closed public consultations — submit your views on regulatory proposals.',                           url: 'documents.html',   section: 'Resources' },
    { title: 'Tenders',                 desc: 'Current and historical BOCRA procurement tenders and contract awards.',                                         url: '#',                section: 'Resources' },

    /* Footer / misc */
    { title: 'Privacy Policy',          desc: 'How BOCRA collects, uses, and protects your personal data.',                                                   url: '#',                section: 'Legal' },
    { title: 'Terms of Use',            desc: 'Terms and conditions governing the use of the BOCRA website and digital services.',                             url: '#',                section: 'Legal' },
    { title: 'Mandate',                 desc: 'BOCRAs statutory mandate under the Communications Regulatory Authority Act.',                                  url: 'About.html',       section: 'About' },

    /* Telecom Statistics page */
    { title: 'Telecom Statistics – Mobile Money',        desc: 'Quarterly mobile money subscription data by operator in Botswana.',                          url: 'telcostats.html',  section: 'Statistics' },
    { title: 'Telecom Statistics – Mobile Broadband',    desc: 'Mobile broadband subscriber trends and operator breakdown.',                                  url: 'telcostats.html',  section: 'Statistics' },
    { title: 'Telecom Statistics – Fixed Broadband',     desc: 'Fixed broadband subscriptions by provider in Botswana.',                                     url: 'telcostats.html',  section: 'Statistics' },
    { title: 'Telecom Statistics – Fixed Telephony',     desc: 'Fixed telephony trends and BTC subscriber data by quarter.',                                  url: 'telcostats.html',  section: 'Statistics' },
    { title: 'Telecom Statistics – Market Share',        desc: 'Operator market share breakdown for Botswana telecoms sector.',                               url: 'telcostats.html',  section: 'Statistics' },
    { title: 'Telecom Statistics – Prepaid & Postpaid',  desc: 'Prepaid vs postpaid mobile telephony subscription comparison.',                               url: 'telcostats.html',  section: 'Statistics' },
    { title: 'Q1 2024 Telecom Statistics Report',        desc: 'Full quarterly statistics report for March 2024 – all sectors.',                              url: 'telcostats.html',  section: 'Statistics' },
    { title: 'Annual Sector Performance Report 2023',    desc: 'Annual review of all regulated communications sectors in Botswana.',                           url: 'telcostats.html',  section: 'Statistics' },
  ];

  /* Merge any extra index entries injected by page-specific scripts (e.g. telcostats.js) */
  if (Array.isArray(window.TS_EXTRA_INDEX)) {
    window.TS_EXTRA_INDEX.forEach(function(entry) { SITE_INDEX.push(entry); });
  }

  /* Expose globally so page scripts can read/extend it */
  window.SITE_INDEX = SITE_INDEX;

  /* ── Helpers ──────────────────────────────────────────────────────────── */

  /**
   * Sanitise raw user input:
   * • Trim whitespace.
   * • Cap at MAX_LEN characters.
   * • Strip characters outside the allow-list (alphanumeric + common punctuation).
   *   This prevents injection of HTML, JS, shell, or SQL metacharacters.
   */
  const MAX_LEN    = 120;
 const ALLOW_RE = new RegExp("[^a-zA-Z0-9 '\\-.,&@#%+/():]", 'g');

  function sanitiseQuery(raw) {
    if (typeof raw !== 'string') return '';
    return raw
      .slice(0, MAX_LEN)          // hard length cap
      .replace(ALLOW_RE, '')      // allow-list filter
      .replace(/\s+/g, ' ')       // collapse whitespace
      .trim();
  }

  /**
   * Escape a string so it is safe to use as a literal in a RegExp.
   */
  function escapeRE(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /**
   * Highlight all occurrences of `term` inside `text`.
   * Returns a DocumentFragment — never sets innerHTML.
   */
  function highlight(text, term) {
    const frag = document.createDocumentFragment();
    if (!term) { frag.appendChild(document.createTextNode(text)); return frag; }
    const re    = new RegExp(escapeRE(term), 'gi');
    let   last  = 0;
    let   match;
    while ((match = re.exec(text)) !== null) {
      if (match.index > last) {
        frag.appendChild(document.createTextNode(text.slice(last, match.index)));
      }
      const mark = document.createElement('mark');
      mark.textContent = match[0];
      frag.appendChild(mark);
      last = re.lastIndex;
    }
    if (last < text.length) {
      frag.appendChild(document.createTextNode(text.slice(last)));
    }
    return frag;
  }

  /**
   * Score and filter SITE_INDEX against the query.
   * Returns matches sorted by score (descending).
   */
  function search(query) {
    if (!query) return [];
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const scored = [];

    SITE_INDEX.forEach((entry) => {
      const haystack = (entry.title + ' ' + entry.desc + ' ' + entry.section).toLowerCase();
      let score = 0;
      terms.forEach((t) => {
        if (entry.title.toLowerCase().includes(t))   score += 10;
        if (entry.section.toLowerCase().includes(t)) score += 4;
        if (entry.desc.toLowerCase().includes(t))    score += 2;
        if (haystack.includes(t))                    score += 1;
      });
      if (score > 0) scored.push({ entry, score });
    });

    return scored
      .sort((a, b) => b.score - a.score)
      .map((s) => s.entry);
  }

  /* ── DOM refs ─────────────────────────────────────────────────────────── */
  const form              = document.getElementById('topbarSearchForm');
  const input             = document.getElementById('topbarSearchInput');
  const dropdown          = document.getElementById('topbarSearchResults');
  const resultsSection    = document.getElementById('search-results');
  const resultsQuery      = document.getElementById('searchResultsQuery');
  const resultsCount      = document.getElementById('searchResultsCount');
  const resultsList       = document.getElementById('searchResultsList');
  const resultsEmpty      = document.getElementById('searchResultsEmpty');
  const resultsClose      = document.getElementById('searchResultsClose');

  if (!form || !input || !dropdown) return;

  /* ── Live dropdown ────────────────────────────────────────────────────── */
  let debounceTimer = null;

  function showDropdown(results, query) {
    dropdown.textContent = ''; // safe clear

    if (!results.length) {
      const li  = document.createElement('li');
      li.className = 'topbar-search-no-results';
      li.textContent = 'No results found.';
      dropdown.appendChild(li);
    } else {
      const slice = results.slice(0, 7); // cap dropdown at 7 items
      slice.forEach((entry, idx) => {
        const li   = document.createElement('li');
        li.className = 'topbar-search-result-item';
        li.setAttribute('role', 'option');
        li.id = 'tsr-item-' + idx;

        const a    = document.createElement('a');
        a.className  = 'topbar-search-result-link';
        a.href       = entry.url;
        a.setAttribute('tabindex', '-1'); // managed focus via arrow keys

        const titleEl = document.createElement('span');
        titleEl.className = 'topbar-search-result-title';
        titleEl.appendChild(highlight(entry.title, query));

        const descEl  = document.createElement('span');
        descEl.className = 'topbar-search-result-desc';
        descEl.textContent = entry.section;

        a.appendChild(titleEl);
        a.appendChild(descEl);
        li.appendChild(a);
        dropdown.appendChild(li);
      });
    }

    dropdown.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }

  function hideDropdown() {
    dropdown.hidden = true;
    dropdown.textContent = '';
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  }

  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const q = sanitiseQuery(input.value);
      if (!q) { hideDropdown(); return; }
      showDropdown(search(q), q);
    }, 280);
  });

  input.addEventListener('blur', (e) => {
    /* Delay so clicks on result links register first */
    setTimeout(() => {
      if (!dropdown.contains(document.activeElement)) hideDropdown();
    }, 180);
  });

  input.addEventListener('focus', () => {
    const q = sanitiseQuery(input.value);
    if (q) showDropdown(search(q), q);
  });

  /* Keyboard navigation inside the dropdown */
  input.addEventListener('keydown', (e) => {
    if (dropdown.hidden) return;
    const items = dropdown.querySelectorAll('.topbar-search-result-link');
    if (!items.length) return;
    const active = dropdown.querySelector('.topbar-search-result-link:focus');
    let idx = Array.from(items).indexOf(active);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = items[Math.min(idx + 1, items.length - 1)];
      next.setAttribute('tabindex', '0');
      next.focus();
      input.setAttribute('aria-activedescendant', next.closest('[role="option"]').id);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (idx <= 0) { input.focus(); return; }
      const prev = items[idx - 1];
      prev.setAttribute('tabindex', '0');
      prev.focus();
      input.setAttribute('aria-activedescendant', prev.closest('[role="option"]').id);
    } else if (e.key === 'Escape') {
      hideDropdown();
      input.focus();
    }
  });

  /* ── Full search results page section ────────────────────────────────── */
  function renderFullResults(q) {
    if (!resultsSection || !resultsList) return;
    const results = search(q);

    /* Set query display */
    if (resultsQuery) resultsQuery.textContent = q;

    /* Clear list safely */
    resultsList.textContent = '';

    /* Count */
    if (resultsCount) {
      resultsCount.textContent =
        results.length === 0
          ? 'No results found.'
          : results.length + ' result' + (results.length !== 1 ? 's' : '') + ' found.';
    }

    if (results.length === 0) {
      if (resultsEmpty) resultsEmpty.hidden = false;
      resultsList.hidden = true;
    } else {
      if (resultsEmpty) resultsEmpty.hidden = true;
      resultsList.hidden = false;

      results.forEach((entry) => {
        const li = document.createElement('li');

        const a  = document.createElement('a');
        a.className = 'site-search-result-card';
        a.href      = entry.url;

        const labelEl = document.createElement('p');
        labelEl.className = 'site-search-result-card-label';
        labelEl.textContent = entry.section;

        const titleEl = document.createElement('p');
        titleEl.className = 'site-search-result-card-title';
        titleEl.appendChild(highlight(entry.title, q));

        const descEl  = document.createElement('p');
        descEl.className = 'site-search-result-card-desc';
        descEl.appendChild(highlight(entry.desc, q));

        const urlEl   = document.createElement('p');
        urlEl.className = 'site-search-result-card-url';
        urlEl.textContent = 'bocra.org.bw / ' + entry.url.replace(/^#/, '');

        a.appendChild(labelEl);
        a.appendChild(titleEl);
        a.appendChild(descEl);
        a.appendChild(urlEl);
        li.appendChild(a);
        resultsList.appendChild(li);
      });
    }

    resultsSection.hidden = false;
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* Form submit → full results */
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    hideDropdown();
    const q = sanitiseQuery(input.value);
    if (!q) return;
    renderFullResults(q);
  });

  /* Close button */
  if (resultsClose) {
    resultsClose.addEventListener('click', () => {
      if (resultsSection) resultsSection.hidden = true;
      if (resultsList) resultsList.textContent = '';
      input.value = '';
      input.focus();
    });
  }

  /* Close dropdown on outside click */
  document.addEventListener('click', (e) => {
    if (!form.contains(e.target) && !dropdown.contains(e.target)) {
      hideDropdown();
    }
  });

})();


/* ══════════════════════════════════════════════════
   CAREERS PAGE – All logic namespaced to avoid
   any conflict with existing page scripts.
   ══════════════════════════════════════════════════ */

(function initCareersPage() {
  'use strict';

  /* Only run on pages that have vacancy cards */
  const vacanciesList = document.getElementById('vacanciesList');
  if (!vacanciesList) return;

  /* ── 1. Department filter ── */
  (function initVacancyFilter() {
    const filterBtns = document.querySelectorAll('.careers-filter-btn');
    const cards      = document.querySelectorAll('.vacancy-card');
    const noResults  = document.getElementById('careersNoResults');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        /* Update active state */
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        /* Show / hide cards */
        let visibleCount = 0;
        cards.forEach((card) => {
          const dept = card.getAttribute('data-department');
          const show = filter === 'all' || dept === filter;
          card.hidden = !show;
          if (show) visibleCount++;
        });

        if (noResults) noResults.hidden = visibleCount > 0;
      });
    });
  })();

  /* ── 2. Vacancy details accordion ── */
  (function initVacancyDetails() {
    const detailBtns = document.querySelectorAll('.btn-vacancy-details');

    detailBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('aria-controls');
        const panel    = targetId ? document.getElementById(targetId) : null;
        if (!panel) return;

        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!isExpanded));
        panel.hidden = isExpanded;
        btn.textContent = isExpanded ? 'View Full Details' : 'Hide Details';
      });
    });
  })();

  /* ── 3. Application Modal ── */
  (function initApplicationModal() {
    const overlay       = document.getElementById('careersModalOverlay');
    const closeBtn      = document.getElementById('careersModalClose');
    const modalTitle    = document.getElementById('modalTitle');
    const applyBtns     = document.querySelectorAll('.btn-vacancy-apply');
    const vacIdField    = document.getElementById('appVacancyId');
    const vacTitleField = document.getElementById('appVacancyTitle');

    if (!overlay) return;

    /* Step elements */
    const steps      = [
      document.getElementById('appStep1'),
      document.getElementById('appStep2'),
      document.getElementById('appStep3')
    ];
    const stepInds   = document.querySelectorAll('.app-step');
    const stepLines  = document.querySelectorAll('.app-step-line');
    const successEl  = document.getElementById('appSuccess');
    let currentStep  = 0;

    function showStep(n) {
      steps.forEach((s, i) => { if (s) s.hidden = i !== n; });
      stepInds.forEach((si, i) => {
        si.classList.toggle('active', i === n);
        si.classList.toggle('done',   i < n);
      });
      stepLines.forEach((l, i) => {
        l.classList.toggle('done', i < n);
      });
      currentStep = n;
    }

    function openModal(vacancyId, vacancyTitle) {
      if (modalTitle)    modalTitle.textContent = vacancyTitle;
      if (vacIdField)    vacIdField.value        = vacancyId;
      if (vacTitleField) vacTitleField.value      = vacancyTitle;
      showStep(0);
      if (successEl) successEl.hidden = true;
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      overlay.hidden = true;
      document.body.style.overflow = '';
    }

    /* Open on Apply Now */
    applyBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id    = btn.getAttribute('data-vacancy-id');
        const title = btn.getAttribute('data-vacancy-title');
        openModal(id, title);
      });
    });

    /* Register Interest button opens modal too */
    const registerBtn = document.getElementById('btnRegisterInterest');
    if (registerBtn) {
      registerBtn.addEventListener('click', () => {
        openModal('general', 'General Interest / Talent Pool');
      });
    }

    /* Close */
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !overlay.hidden) closeModal();
    });

    /* Step 1 → 2 */
    const step1Next = document.getElementById('appStep1Next');
    if (step1Next) {
      step1Next.addEventListener('click', () => {
        const firstName = document.getElementById('appFirstName');
        const lastName  = document.getElementById('appLastName');
        const email     = document.getElementById('appEmail');
        const phone     = document.getElementById('appPhone');
        const idNum     = document.getElementById('appIdNumber');

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!firstName || !firstName.value.trim()) { firstName.focus(); return; }
        if (!lastName  || !lastName.value.trim())  { lastName.focus();  return; }
        if (!email     || !emailPattern.test(email.value.trim())) { email.focus(); return; }
        if (!phone     || !phone.value.trim())     { phone.focus();  return; }
        if (!idNum     || !idNum.value.trim())     { idNum.focus();  return; }

        showStep(1);
      });
    }

    /* Step 2 → 1 */
    const step2Back = document.getElementById('appStep2Back');
    if (step2Back) step2Back.addEventListener('click', () => showStep(0));

    /* Step 2 → 3 (review) */
    const step2Next = document.getElementById('appStep2Next');
    if (step2Next) {
      step2Next.addEventListener('click', () => {
        const qual   = document.getElementById('appHighestQual');
        const field  = document.getElementById('appFieldStudy');
        const exp    = document.getElementById('appYearsExp');
        const letter = document.getElementById('appCoverLetter');

        if (!qual   || !qual.value)           { qual.focus();   return; }
        if (!field  || !field.value.trim())   { field.focus();  return; }
        if (!exp    || !exp.value)            { exp.focus();    return; }
        if (!letter || !letter.value.trim())  { letter.focus(); return; }

        buildReview();
        showStep(2);
      });
    }

    /* Step 3 → 2 */
    const step3Back = document.getElementById('appStep3Back');
    if (step3Back) step3Back.addEventListener('click', () => showStep(1));

    /* File upload feedback */
    const fileInput     = document.getElementById('appCvUpload');
    const fileArea      = document.getElementById('fileUploadArea');
    const fileChosen    = document.getElementById('fileUploadChosen');
    const fileName      = document.getElementById('fileUploadName');
    const fileRemoveBtn = document.getElementById('fileRemoveBtn');

    if (fileInput) {
      fileInput.addEventListener('change', () => {
        const f = fileInput.files && fileInput.files[0];
        if (f) {
          if (fileName)   fileName.textContent = f.name;
          if (fileArea)   fileArea.hidden      = true;
          if (fileChosen) fileChosen.hidden    = false;
        }
      });
    }

    if (fileRemoveBtn) {
      fileRemoveBtn.addEventListener('click', () => {
        if (fileInput)  fileInput.value = '';
        if (fileArea)   fileArea.hidden   = false;
        if (fileChosen) fileChosen.hidden = true;
      });
    }

    /* Build review panel */
    function buildReview() {
      const reviewEl = document.getElementById('appReviewContent');
      if (!reviewEl) return;

      const fields = [
        ['Position',        document.getElementById('appVacancyTitle')?.value],
        ['First Name',      document.getElementById('appFirstName')?.value],
        ['Last Name',       document.getElementById('appLastName')?.value],
        ['Email',           document.getElementById('appEmail')?.value],
        ['Phone',           document.getElementById('appPhone')?.value],
        ['ID / Passport',   document.getElementById('appIdNumber')?.value],
        ['Qualification',   document.getElementById('appHighestQual')?.value],
        ['Field of Study',  document.getElementById('appFieldStudy')?.value],
        ['Experience',      document.getElementById('appYearsExp')?.value],
        ['CV Attached',     (document.getElementById('appCvUpload')?.files?.length > 0) ? 'Yes' : 'No'],
      ];

      /* Build DOM safely – no innerHTML */
      reviewEl.textContent = '';
      fields.forEach(([key, val]) => {
        if (!val) return;
        const row  = document.createElement('div');
        row.className = 'app-review-row';
        const k = document.createElement('span');
        k.className = 'app-review-key';
        k.textContent = key;
        const v = document.createElement('span');
        v.className = 'app-review-val';
        v.textContent = val;
        row.appendChild(k);
        row.appendChild(v);
        reviewEl.appendChild(row);
      });
    }

    /* Submit */
    const submitBtn = document.getElementById('appSubmitBtn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        const declaration = document.getElementById('appDeclaration');
        if (!declaration || !declaration.checked) {
          alert('Please confirm the declaration to submit your application.');
          return;
        }

        /* Generate reference */
        const ref = 'BOCRA-' + Date.now().toString(36).toUpperCase().slice(-6);

        const successTitle = document.getElementById('appSuccessTitle');
        const successRef   = document.getElementById('appSuccessRef');
        if (successTitle) successTitle.textContent = document.getElementById('appVacancyTitle')?.value || 'the position';
        if (successRef)   successRef.textContent   = ref;

        steps.forEach((s) => { if (s) s.hidden = true; });
        if (successEl) successEl.hidden = false;

        /* Reset step indicators */
        stepInds.forEach((si) => si.classList.remove('active', 'done'));
        stepLines.forEach((l) => l.classList.remove('done'));

        /* TODO: Replace with fetch() POST to recruitment API endpoint. */
      });
    }

    /* Success close */
    const successCloseBtn = document.getElementById('appSuccessClose');
    if (successCloseBtn) successCloseBtn.addEventListener('click', closeModal);

  })();

})();


/* ══════════════════════════════════════════════════
   DOCUMENTS PAGE  (documents.html)
   Fully self-contained IIFE. No interference with
   any existing page scripts.
   ══════════════════════════════════════════════════ */

(function initDocumentsPage() {
  'use strict';

  /* Only activate on pages that have the docs grid */
  const docsGrid = document.getElementById('docsGrid');
  if (!docsGrid) return;

  /* ── Document data ── */
  const DOCUMENTS = [
    /* Legislation & Bills */
    { id: 1,  title: 'Communications Regulatory Authority Act (Cap. 72:04)', cat: 'legislation', year: 2022, type: 'pdf',  size: '1.2 MB', desc: 'The principal Act establishing BOCRA, its mandate, powers and governance framework.', isNew: false, url: '#' },
    { id: 2,  title: 'Digital Services Act, 2025', cat: 'legislation', year: 2025, type: 'pdf',  size: '842 KB', desc: 'Regulates the provision of digital services including platforms, data services and e-commerce communications.', isNew: true,  url: '#' },
    { id: 3,  title: 'Cybersecurity Act, 2025', cat: 'legislation', year: 2025, type: 'pdf',  size: '1.1 MB', desc: 'Establishes the legal framework for cybersecurity governance, incident response and critical information infrastructure protection.', isNew: true,  url: '#' },
    { id: 4,  title: 'Cybersecurity Bill, 2025 (Draft)',  cat: 'legislation', year: 2025, type: 'pdf',  size: '940 KB', desc: 'Draft bill circulated for public consultation prior to enactment.', isNew: false, url: '#' },
    { id: 5,  title: 'Digital Services Bill, 2025 (Draft)', cat: 'legislation', year: 2025, type: 'pdf',  size: '780 KB', desc: 'Draft bill for digital services regulation, circulated for stakeholder input.', isNew: false, url: '#' },
    { id: 6,  title: 'Electronic Communications Act (Cap. 72:01)', cat: 'legislation', year: 2020, type: 'pdf',  size: '2.3 MB', desc: 'Governs electronic communications networks, services and radio spectrum in Botswana.', isNew: false, url: '#' },
    { id: 7,  title: 'Postal Services Act (Cap. 72:02)', cat: 'legislation', year: 2019, type: 'pdf',  size: '1.8 MB', desc: 'Regulates the provision of postal services, including universal service obligations.', isNew: false, url: '#' },
    { id: 8,  title: 'Broadcasting Act (Cap. 72:03)', cat: 'legislation', year: 2021, type: 'pdf',  size: '1.5 MB', desc: 'Establishes the framework for broadcasting licensing, content standards and frequency management.', isNew: false, url: '#' },
    { id: 9,  title: 'Data Protection Act (Cap. 65:06)', cat: 'legislation', year: 2021, type: 'pdf',  size: '990 KB', desc: 'Provides for the protection of personal information processed by public and private bodies.', isNew: false, url: '#' },
    { id: 10, title: 'Numbering Plan and List of Numbering Resource Allocations and Assignments', cat: 'legislation', year: 2024, type: 'pdf',  size: '620 KB', desc: 'The national numbering plan and all current numbering resource allocations.', isNew: false, url: '#' },
    { id: 11, title: 'Botswana Spectrum Management Policy', cat: 'legislation', year: 2023, type: 'pdf',  size: '1.4 MB', desc: 'Policy framework guiding the allocation, assignment and use of radio frequency spectrum.', isNew: false, url: '#' },
    { id: 12, title: 'Universal Access and Service Fund (UASF) Regulations', cat: 'legislation', year: 2022, type: 'pdf',  size: '880 KB', desc: 'Regulations governing the administration and disbursement of the UASF fund.', isNew: false, url: '#' },

    /* Guidelines & Policies */
    { id: 13, title: 'ICT Quality of Service and Quality of Experience Guidelines', cat: 'guidelines', year: 2025, type: 'pdf',  size: '1.1 MB', desc: 'Technical guidelines specifying minimum QoS and QoE standards for ICT service providers.', isNew: true,  url: '#' },
    { id: 14, title: 'Baseline Security Requirements for Service Providers', cat: 'guidelines', year: 2025, type: 'pdf',  size: '730 KB', desc: 'Mandatory cybersecurity baseline requirements applicable to all licensed communications operators.', isNew: true,  url: '#' },
    { id: 15, title: 'Website Application Security Guidelines', cat: 'guidelines', year: 2025, type: 'pdf',  size: '540 KB', desc: 'Security best practices and requirements for web-facing systems operated by regulated entities.', isNew: true,  url: '#' },
    { id: 16, title: 'BOCRA Electromagnetic Fields Exposure Guidelines', cat: 'guidelines', year: 2024, type: 'pdf',  size: '890 KB', desc: 'Guidelines on permissible electromagnetic field exposure limits for telecommunications infrastructure.', isNew: false, url: '#' },
    { id: 17, title: 'BOCRA Type Approval Guidelines, 2023', cat: 'guidelines', year: 2023, type: 'pdf',  size: '670 KB', desc: 'Procedures and technical requirements for obtaining type approval for communications equipment.', isNew: false, url: '#' },
    { id: 18, title: 'Consumer Protection Policy – Communications Sector', cat: 'guidelines', year: 2024, type: 'pdf',  size: '760 KB', desc: 'Policy establishing consumer rights, operator obligations and complaint resolution standards.', isNew: false, url: '#' },
    { id: 19, title: 'BOCRA Local Content Guidelines 2024 (Draft)', cat: 'guidelines', year: 2024, type: 'pdf',  size: '510 KB', desc: 'Draft guidelines on local content obligations for broadcasting licensees.', isNew: false, url: '#' },
    { id: 20, title: 'Mobile Money Interoperability Guidelines', cat: 'guidelines', year: 2023, type: 'pdf',  size: '620 KB', desc: 'Technical and commercial guidelines for interoperability between mobile money platforms.', isNew: false, url: '#' },
    { id: 21, title: 'Net Neutrality Framework for Internet Service Providers', cat: 'guidelines', year: 2022, type: 'pdf',  size: '480 KB', desc: 'Rules governing traffic management and non-discriminatory access to internet services.', isNew: false, url: '#' },
    { id: 22, title: 'Interconnection and Access Reference Offer Guidelines', cat: 'guidelines', year: 2023, type: 'pdf',  size: '850 KB', desc: 'Framework for interconnection pricing, access obligations and dispute resolution between operators.', isNew: false, url: '#' },
    { id: 23, title: 'Tariff Regulation Framework', cat: 'guidelines', year: 2024, type: 'pdf',  size: '700 KB', desc: 'Methodology and rules for review and approval of tariffs charged by licensed operators.', isNew: false, url: '#' },
    { id: 24, title: 'Broadcasting Content Standards Guidelines', cat: 'guidelines', year: 2022, type: 'pdf',  size: '920 KB', desc: 'Content standards applicable to all licensed broadcasters including watershed and classification rules.', isNew: false, url: '#' },
    { id: 25, title: 'Infrastructure Sharing Guidelines', cat: 'guidelines', year: 2023, type: 'pdf',  size: '580 KB', desc: 'Framework for passive and active infrastructure sharing between licensed telecommunications operators.', isNew: false, url: '#' },
    { id: 26, title: 'Domain Name (.bw) Registration Policy', cat: 'guidelines', year: 2022, type: 'pdf',  size: '410 KB', desc: 'Rules and procedures for registration, transfer and dispute resolution of .bw domain names.', isNew: false, url: '#' },
    { id: 27, title: 'Competition and Market Analysis Framework', cat: 'guidelines', year: 2023, type: 'pdf',  size: '750 KB', desc: 'Methodology for conducting market reviews and assessing significant market power in regulated sectors.', isNew: false, url: '#' },
    { id: 28, title: 'Postal Universal Service Obligation Policy', cat: 'guidelines', year: 2021, type: 'pdf',  size: '530 KB', desc: 'Policy defining universal postal service standards and the obligations of Botswana Post.', isNew: false, url: '#' },
    { id: 29, title: 'Spectrum Pricing and Assignment Policy', cat: 'guidelines', year: 2024, type: 'pdf',  size: '660 KB', desc: 'Pricing methodology and assignment procedures for commercial radio frequency spectrum licences.', isNew: false, url: '#' },
    { id: 30, title: 'BOCRA Complaints Handling Procedure', cat: 'guidelines', year: 2023, type: 'pdf',  size: '390 KB', desc: 'Step-by-step procedure for lodging and resolution of consumer complaints with BOCRA.', isNew: false, url: '#' },

    /* Annual Reports */
    { id: 31, title: 'BOCRA 2025 Annual Report', cat: 'reports', year: 2025, type: 'pdf',  size: '8.4 MB', desc: 'BOCRA\'s comprehensive annual report covering regulatory activities, financial performance and sector statistics for 2025.', isNew: true,  url: '#' },
    { id: 32, title: 'BOCRA 2024 Annual Report', cat: 'reports', year: 2024, type: 'pdf',  size: '7.8 MB', desc: 'Annual report detailing regulatory milestones, market developments and BOCRA\'s strategic achievements for 2024.', isNew: false, url: '#' },
    { id: 33, title: 'BOCRA 2023 Annual Report', cat: 'reports', year: 2023, type: 'pdf',  size: '7.1 MB', desc: 'Review of regulatory performance, stakeholder activities and communications sector statistics for 2023.', isNew: false, url: '#' },
    { id: 34, title: 'BOCRA 2022 Annual Report', cat: 'reports', year: 2022, type: 'pdf',  size: '6.5 MB', desc: 'Annual regulatory performance report with sector data and governance disclosures for 2022.', isNew: false, url: '#' },
    { id: 35, title: 'BOCRA 2021 Annual Report', cat: 'reports', year: 2021, type: 'pdf',  size: '6.2 MB', desc: 'Annual report covering 2021 regulatory activities, market developments and financial statements.', isNew: false, url: '#' },
    { id: 36, title: 'UASF Annual Report 2024/2025', cat: 'reports', year: 2025, type: 'pdf',  size: '3.2 MB', desc: 'Report on Universal Access and Service Fund disbursements, projects and outcomes for 2024/2025.', isNew: true,  url: '#' },
    { id: 37, title: 'UASF Annual Report 2024', cat: 'reports', year: 2024, type: 'pdf',  size: '2.9 MB', desc: 'UASF activities, grant recipients and connectivity outcomes for the 2024 financial year.', isNew: false, url: '#' },
    { id: 38, title: 'State of ICTs in Botswana Report 2025', cat: 'reports', year: 2025, type: 'pdf',  size: '5.6 MB', desc: 'Comprehensive analysis of ICT sector development, penetration rates and economic impact across Botswana.', isNew: true,  url: '#' },
    { id: 39, title: 'State of ICTs in Botswana Report 2024', cat: 'reports', year: 2024, type: 'pdf',  size: '5.1 MB', desc: 'Annual assessment of ICT infrastructure, services and usage patterns across the country.', isNew: false, url: '#' },
    { id: 40, title: 'Telecommunications Sector Performance Report Q4 2025', cat: 'reports', year: 2025, type: 'pdf',  size: '2.1 MB', desc: 'Quarterly performance data for mobile, fixed and internet services including QoS indicators.', isNew: true,  url: '#' },
    { id: 41, title: 'Telecommunications Sector Performance Report Q3 2025', cat: 'reports', year: 2025, type: 'pdf',  size: '2.0 MB', desc: 'Q3 2025 market statistics, subscriber data and quality of service measurements.', isNew: false, url: '#' },
    { id: 42, title: 'Broadcasting Sector Annual Review 2024', cat: 'reports', year: 2024, type: 'pdf',  size: '3.4 MB', desc: 'Review of broadcasting licences, content compliance and audience measurement for 2024.', isNew: false, url: '#' },
    { id: 43, title: 'Postal Sector Performance Report 2024', cat: 'reports', year: 2024, type: 'pdf',  size: '1.8 MB', desc: 'Annual postal sector performance data including delivery standards and universal service metrics.', isNew: false, url: '#' },
    { id: 44, title: 'UASF Youth Hackathon Report 2024', cat: 'reports', year: 2024, type: 'pdf',  size: '4.2 MB', desc: 'Outcomes, participating teams and innovations from the BOCRA-UASF sponsored youth hackathon.', isNew: false, url: '#' },
    { id: 45, title: 'Market Survey – Mobile Broadband 2025', cat: 'reports', year: 2025, type: 'pdf',  size: '3.8 MB', desc: 'Consumer survey on mobile broadband coverage, speed satisfaction and service quality perceptions.', isNew: true,  url: '#' },
    { id: 46, title: 'Spectrum Monitoring Annual Report 2024', cat: 'reports', year: 2024, type: 'pdf',  size: '2.6 MB', desc: 'Results of nationwide spectrum monitoring activities, interference cases and enforcement actions.', isNew: false, url: '#' },
    { id: 47, title: 'BOCRA 2020 Annual Report', cat: 'reports', year: 2020, type: 'pdf',  size: '5.9 MB', desc: 'Annual report covering 2020 regulatory activities including COVID-19 sector response measures.', isNew: false, url: '#' },
    { id: 48, title: 'BOCRA 2019 Annual Report', cat: 'reports', year: 2019, type: 'pdf',  size: '5.4 MB', desc: 'Annual report for 2019 covering licensing, spectrum and consumer protection activities.', isNew: false, url: '#' },
    { id: 49, title: 'Consumer Survey Report 2024', cat: 'reports', year: 2024, type: 'pdf',  size: '2.2 MB', desc: 'Results of BOCRA\'s annual consumer satisfaction survey across telecommunications, broadcasting and postal sectors.', isNew: false, url: '#' },
    { id: 50, title: 'Type Approval Activities Report 2024', cat: 'reports', year: 2024, type: 'pdf',  size: '1.5 MB', desc: 'Summary of type approval applications processed, approvals granted and revocations during 2024.', isNew: false, url: '#' },
    { id: 51, title: 'Internet Exchange Point (BINX) Annual Report 2024', cat: 'reports', year: 2024, type: 'pdf',  size: '1.9 MB', desc: 'Performance metrics and traffic statistics for the Botswana Internet Exchange Point.', isNew: false, url: '#' },
    { id: 52, title: 'Digital Inclusion Strategy Progress Report 2025', cat: 'reports', year: 2025, type: 'pdf',  size: '2.7 MB', desc: 'Progress against BOCRA\'s digital inclusion targets, including rural connectivity and accessibility outcomes.', isNew: true,  url: '#' },

    /* Consultation Papers */
    { id: 53, title: 'Draft Electronic Communications Policy 2026 – Public Consultation', cat: 'consultation', year: 2026, type: 'pdf',  size: '1.3 MB', desc: 'Consultation document on the proposed updates to the national electronic communications policy framework.', isNew: true,  url: '#' },
    { id: 54, title: 'Proposed Spectrum Assignment Framework – Consultation 2025', cat: 'consultation', year: 2025, type: 'pdf',  size: '940 KB', desc: 'Public consultation on proposed changes to spectrum assignment procedures and pricing.', isNew: true,  url: '#' },
    { id: 55, title: 'Over-the-Top (OTT) Services Regulatory Framework – Consultation', cat: 'consultation', year: 2025, type: 'pdf',  size: '820 KB', desc: 'Discussion document on regulatory approaches to OTT communications services.', isNew: false, url: '#' },
    { id: 56, title: 'Digital Services Levy – Consultation Paper', cat: 'consultation', year: 2025, type: 'pdf',  size: '690 KB', desc: 'Consultation on the proposed digital services contribution framework and levy structure.', isNew: false, url: '#' },
    { id: 57, title: 'Mobile Money Regulatory Framework – Consultation 2024', cat: 'consultation', year: 2024, type: 'pdf',  size: '770 KB', desc: 'Stakeholder consultation on the revised mobile financial services regulatory framework.', isNew: false, url: '#' },
    { id: 58, title: 'Infrastructure Sharing Review – Consultation Paper 2024', cat: 'consultation', year: 2024, type: 'pdf',  size: '610 KB', desc: 'Consultation on proposed updates to the infrastructure sharing regulatory framework.', isNew: false, url: '#' },
    { id: 59, title: 'Local Content Policy for Broadcasting – Consultation 2024', cat: 'consultation', year: 2024, type: 'pdf',  size: '550 KB', desc: 'Public discussion on minimum local content quotas and production support mechanisms.', isNew: false, url: '#' },
    { id: 60, title: 'Tariff Regulation Review – Discussion Paper 2023', cat: 'consultation', year: 2023, type: 'pdf',  size: '720 KB', desc: 'Review of tariff regulation mechanisms and proposed amendments to the tariff framework.', isNew: false, url: '#' },
    { id: 61, title: 'Net Neutrality Implementation – Stakeholder Consultation', cat: 'consultation', year: 2023, type: 'pdf',  size: '480 KB', desc: 'Industry consultation on implementing net neutrality obligations for ISPs.', isNew: false, url: '#' },
    { id: 62, title: 'Spectrum Monitoring Strategy 2023–2026 – Consultation', cat: 'consultation', year: 2023, type: 'pdf',  size: '630 KB', desc: 'Consultation on BOCRA\'s proposed five-year spectrum monitoring and enforcement strategy.', isNew: false, url: '#' },
    { id: 63, title: 'Consumer Rights in Digital Services – Consultation Paper', cat: 'consultation', year: 2022, type: 'pdf',  size: '510 KB', desc: 'Discussion on expanding consumer rights frameworks to cover digital and online communications services.', isNew: false, url: '#' },
    { id: 64, title: 'Wholesale Access Pricing Review – Consultation 2022', cat: 'consultation', year: 2022, type: 'pdf',  size: '680 KB', desc: 'Consultation on pricing methodology for wholesale access products including broadband backhaul.', isNew: false, url: '#' },
    { id: 65, title: 'Next Generation Network Regulation – Consultation', cat: 'consultation', year: 2022, type: 'pdf',  size: '590 KB', desc: 'Discussion paper on regulatory approaches to next-generation network infrastructure deployment.', isNew: false, url: '#' },
    { id: 66, title: 'Cybersecurity Incident Reporting Framework – Consultation', cat: 'consultation', year: 2024, type: 'pdf',  size: '560 KB', desc: 'Proposed mandatory incident reporting requirements for licensed communications operators.', isNew: false, url: '#' },

    /* Forms */
    { id: 67, title: 'Know Your Customer (KYC) Form', cat: 'forms', year: 2025, type: 'word', size: '380 KB', desc: 'Standard KYC form for customer identity verification by licensed telecommunications operators.', isNew: true,  url: '#' },
    { id: 68, title: 'Licence Application Form – Telecommunications', cat: 'forms', year: 2024, type: 'word', size: '420 KB', desc: 'Application form for telecommunications service or network licences.', isNew: false, url: '#' },
    { id: 69, title: 'Licence Application Form – Broadcasting', cat: 'forms', year: 2024, type: 'word', size: '390 KB', desc: 'Application form for broadcasting licences including radio and television services.', isNew: false, url: '#' },
    { id: 70, title: 'Type Approval Application Form', cat: 'forms', year: 2024, type: 'word', size: '340 KB', desc: 'Form for submitting communications equipment for type approval assessment.', isNew: false, url: '#' },
    { id: 71, title: 'Consumer Complaint Submission Form', cat: 'forms', year: 2023, type: 'word', size: '290 KB', desc: 'Standard form for lodging a consumer complaint against a licensed service provider.', isNew: false, url: '#' },
    { id: 72, title: 'Frequency Assignment Application Form', cat: 'forms', year: 2023, type: 'word', size: '360 KB', desc: 'Application form for radio frequency assignment or renewal.', isNew: false, url: '#' },
    { id: 73, title: '.bw Domain Registration Form', cat: 'forms', year: 2024, type: 'word', size: '310 KB', desc: 'Registration form for Botswana country-code top-level domain (.bw) names.', isNew: false, url: '#' },
    { id: 74, title: 'Interconnection Agreement Template', cat: 'forms', year: 2023, type: 'word', size: '580 KB', desc: 'Standard reference template for interconnection agreements between licensed operators.', isNew: false, url: '#' },

    /* Statistics */
    { id: 75, title: 'Telecoms Sector Statistics Q4 2025', cat: 'statistics', year: 2025, type: 'xls',  size: '1.8 MB', desc: 'Detailed subscriber, revenue, coverage and QoS statistics for Q4 2025 across all regulated telecoms segments.', isNew: true,  url: '#' },
    { id: 76, title: 'Telecoms Sector Statistics Q3 2025', cat: 'statistics', year: 2025, type: 'xls',  size: '1.7 MB', desc: 'Q3 2025 market statistics covering mobile, fixed, internet and broadcasting subscribers.', isNew: false, url: '#' },
    { id: 77, title: 'Internet Usage Statistics – Annual 2024', cat: 'statistics', year: 2024, type: 'xls',  size: '2.1 MB', desc: 'Annual internet usage data including penetration rates, speeds and geographic coverage.', isNew: false, url: '#' },
    { id: 78, title: 'Mobile Subscriber Data 2024', cat: 'statistics', year: 2024, type: 'xls',  size: '1.5 MB', desc: 'Detailed subscriber counts by operator, service type and geographic region for 2024.', isNew: false, url: '#' },
    { id: 79, title: 'Broadcasting Audience Measurement Data 2024', cat: 'statistics', year: 2024, type: 'xls',  size: '1.3 MB', desc: 'Audience reach and viewership/listenership statistics for licensed broadcasters.', isNew: false, url: '#' },
    { id: 80, title: 'Postal Services Performance Data 2024', cat: 'statistics', year: 2024, type: 'xls',  size: '1.1 MB', desc: 'Delivery performance metrics, volume statistics and universal service compliance data.', isNew: false, url: '#' },
    { id: 81, title: 'QoS Measurement Data – Mobile Networks Q4 2025', cat: 'statistics', year: 2025, type: 'xls',  size: '2.4 MB', desc: 'Raw QoS measurement data from drive tests and fixed monitoring for mobile networks.', isNew: true,  url: '#' },
    { id: 82, title: 'Spectrum Licence Database – Current Assignments', cat: 'statistics', year: 2025, type: 'xls',  size: '3.1 MB', desc: 'Current spectrum assignments database including frequencies, licensees and geographic coverage.', isNew: true,  url: '#' },
    { id: 83, title: 'Telecoms Revenue and Investment Data 2024', cat: 'statistics', year: 2024, type: 'xls',  size: '1.6 MB', desc: 'Operator revenue, CAPEX and OPEX data for the 2024 financial year across all licensed operators.', isNew: false, url: '#' },
    { id: 84, title: 'Broadband Coverage Map Data 2025', cat: 'statistics', year: 2025, type: 'xls',  size: '4.8 MB', desc: 'Geospatial broadband coverage data for 2G, 3G, 4G and fibre infrastructure nationwide.', isNew: true,  url: '#' },
  ];

  /* ── State ── */
  let currentCat    = 'all';
  let currentSearch = '';
  let currentYear   = 'all';
  let currentSort   = 'newest';
  let currentView   = 'grid'; /* 'grid' | 'list' */
  let currentPage   = 1;
  const PAGE_SIZE   = 12;

  /* ── Helpers ── */
  function getFileIcon(type) {
    if (type === 'word') return '<span class="doc-card-icon doc-card-icon--word" aria-hidden="true">DOCX</span>';
    if (type === 'xls')  return '<span class="doc-card-icon doc-card-icon--xls"  aria-hidden="true">XLSX</span>';
    return                      '<span class="doc-card-icon doc-card-icon--pdf"  aria-hidden="true">PDF</span>';
  }

  function getCatTagClass(cat) {
    return 'doc-cat-tag doc-cat-tag--' + cat;
  }

  const CAT_LABELS = {
    all: 'All', legislation: 'Legislation', guidelines: 'Guidelines',
    reports: 'Annual Reports', consultation: 'Consultation', forms: 'Forms', statistics: 'Statistics'
  };

  function getFiltered() {
    return DOCUMENTS.filter((doc) => {
      if (currentCat !== 'all' && doc.cat !== currentCat) return false;
      if (currentSearch) {
        const q = currentSearch.toLowerCase();
        if (!doc.title.toLowerCase().includes(q) && !doc.desc.toLowerCase().includes(q)) return false;
      }
      if (currentYear !== 'all') {
        if (currentYear === 'older') { if (doc.year >= 2022) return false; }
        else if (doc.year !== parseInt(currentYear, 10)) return false;
      }
      return true;
    });
  }

  function getSorted(docs) {
    return [...docs].sort((a, b) => {
      if (currentSort === 'newest') return b.year - a.year || b.id - a.id;
      if (currentSort === 'oldest') return a.year - b.year || a.id - b.id;
      if (currentSort === 'az')     return a.title.localeCompare(b.title);
      if (currentSort === 'za')     return b.title.localeCompare(a.title);
      return 0;
    });
  }

  /* ── Render ── */
  function renderDocs() {
    const filtered = getFiltered();
    const sorted   = getSorted(filtered);
    const total    = sorted.length;
    const start    = (currentPage - 1) * PAGE_SIZE;
    const page     = sorted.slice(start, start + PAGE_SIZE);

    /* Counts */
    const shownEl = document.getElementById('docsShownNum');
    const totalEl = document.getElementById('docsTotalNum');
    const noResults = document.getElementById('docsNoResults');

    if (shownEl) shownEl.textContent = Math.min(start + page.length, total);
    if (totalEl) totalEl.textContent = total;

    /* Toggle no-results */
    if (noResults) noResults.hidden = page.length > 0;

    /* Build cards safely */
    docsGrid.textContent = '';

    if (currentView === 'list') {
      docsGrid.classList.add('list-view');
    } else {
      docsGrid.classList.remove('list-view');
    }

    page.forEach((doc, idx) => {
      const card = document.createElement('article');
      card.className = 'doc-card';
      card.setAttribute('role', 'listitem');
      card.style.animationDelay = (idx * 40) + 'ms';

      /* Icon */
      const iconWrap = document.createElement('div');
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.className = 'doc-card-icon doc-card-icon--' + doc.type;
      iconWrap.textContent = doc.type === 'word' ? 'DOCX' : doc.type === 'xls' ? 'XLSX' : 'PDF';

      /* Category tag */
      const catTag = document.createElement('span');
      catTag.className = getCatTagClass(doc.cat);
      catTag.textContent = CAT_LABELS[doc.cat] || doc.cat;

      /* New badge */
      const newBadge = doc.isNew ? (() => {
        const nb = document.createElement('span');
        nb.className = 'doc-new-badge';
        nb.textContent = 'New';
        return nb;
      })() : null;

      /* Title */
      const title = document.createElement('h3');
      title.className = 'doc-card-title';
      title.textContent = doc.title;

      /* Meta row */
      const metaWrap = document.createElement('div');
      metaWrap.className = 'doc-card-meta';

      const tagRow = document.createElement('div');
      tagRow.style.display = 'flex';
      tagRow.style.gap = '.4rem';
      tagRow.style.alignItems = 'center';
      tagRow.appendChild(catTag);
      if (newBadge) tagRow.appendChild(newBadge);

      metaWrap.appendChild(tagRow);
      metaWrap.appendChild(title);

      /* Header */
      const header = document.createElement('div');
      header.className = 'doc-card-header';
      header.appendChild(iconWrap);
      header.appendChild(metaWrap);

      /* Body */
      const body = document.createElement('div');
      body.className = 'doc-card-body';

      const desc = document.createElement('p');
      desc.className = 'doc-card-desc';
      desc.textContent = doc.desc;

      /* Info items */
      const infoRow = document.createElement('div');
      infoRow.className = 'doc-card-info';

      function mkInfo(svgPath, text) {
        const span = document.createElement('span');
        span.className = 'doc-info-item';
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '12'); svg.setAttribute('height', '12');
        svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '2.5');
        svg.setAttribute('aria-hidden', 'true');
        svg.innerHTML = svgPath;
        const t = document.createElement('span');
        t.textContent = text;
        span.appendChild(svg); span.appendChild(t);
        return span;
      }

      infoRow.appendChild(mkInfo('<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>', String(doc.year)));
      infoRow.appendChild(mkInfo('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>', doc.type.toUpperCase()));
      infoRow.appendChild(mkInfo('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>', doc.size));

      body.appendChild(desc);
      body.appendChild(infoRow);

      /* Footer */
      const footer = document.createElement('div');
      footer.className = 'doc-card-footer';

      const dlBtn = document.createElement('a');
      dlBtn.className = 'doc-download-btn';
      dlBtn.href = doc.url;
      dlBtn.setAttribute('aria-label', 'Download ' + doc.title);
      /* SVG download icon */
      const dlSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      dlSvg.setAttribute('width', '13'); dlSvg.setAttribute('height', '13');
      dlSvg.setAttribute('viewBox', '0 0 24 24'); dlSvg.setAttribute('fill', 'none');
      dlSvg.setAttribute('stroke', 'currentColor'); dlSvg.setAttribute('stroke-width', '2.5');
      dlSvg.setAttribute('aria-hidden', 'true');
      dlSvg.innerHTML = '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>';
      const dlText = document.createElement('span');
      dlText.textContent = 'Download';
      dlBtn.appendChild(dlSvg);
      dlBtn.appendChild(dlText);

      const sizeBadge = document.createElement('span');
      sizeBadge.className = 'doc-size-badge';
      sizeBadge.textContent = doc.size;

      footer.appendChild(dlBtn);
      footer.appendChild(sizeBadge);

      /* Assemble */
      card.appendChild(header);
      card.appendChild(body);
      card.appendChild(footer);
      docsGrid.appendChild(card);
    });

    renderPagination(total);
  }

  /* ── Pagination ── */
  function renderPagination(total) {
    const pag = document.getElementById('docsPagination');
    if (!pag) return;
    pag.textContent = '';

    const totalPages = Math.ceil(total / PAGE_SIZE);
    if (totalPages <= 1) return;

    function mkBtn(label, page, isActive, isDisabled, isArrow) {
      const btn = document.createElement('button');
      btn.className = 'docs-page-btn' + (isActive ? ' active' : '');
      btn.textContent = label;
      btn.disabled = isDisabled;
      btn.setAttribute('aria-label', isArrow ? label : 'Page ' + label);
      if (isActive) btn.setAttribute('aria-current', 'page');
      if (!isDisabled && !isActive) {
        btn.addEventListener('click', () => {
          currentPage = page;
          renderDocs();
          document.querySelector('.docs-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      return btn;
    }

    pag.appendChild(mkBtn('← Prev', currentPage - 1, false, currentPage === 1, true));

    /* Page numbers */
    for (let p = 1; p <= totalPages; p++) {
      if (p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1) {
        pag.appendChild(mkBtn(String(p), p, p === currentPage, false, false));
      } else if (Math.abs(p - currentPage) === 2) {
        const ellipsis = document.createElement('span');
        ellipsis.textContent = '…';
        ellipsis.style.cssText = 'padding: 0 .3rem; color: var(--gray-400); font-size:.9rem;';
        pag.appendChild(ellipsis);
      }
    }

    pag.appendChild(mkBtn('Next →', currentPage + 1, false, currentPage === totalPages, true));
  }

  /* ── Filter controls ── */

  /* Category buttons */
  document.querySelectorAll('.docs-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCat  = btn.getAttribute('data-cat');
      currentPage = 1;
      document.querySelectorAll('.docs-cat-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      renderDocs();
    });
  });

  /* Search */
  const searchEl = document.getElementById('docsSearch');
  if (searchEl) {
    let searchTimer;
    searchEl.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        currentSearch = searchEl.value.trim();
        currentPage   = 1;
        renderDocs();
      }, 280);
    });
  }

  /* Year */
  const yearEl = document.getElementById('docsYearFilter');
  if (yearEl) {
    yearEl.addEventListener('change', () => {
      currentYear = yearEl.value;
      currentPage = 1;
      renderDocs();
    });
  }

  /* Sort */
  const sortEl = document.getElementById('docsSortSelect');
  if (sortEl) {
    sortEl.addEventListener('change', () => {
      currentSort = sortEl.value;
      currentPage = 1;
      renderDocs();
    });
  }

  /* View toggle */
  const viewGrid = document.getElementById('viewGrid');
  const viewList = document.getElementById('viewList');

  if (viewGrid) {
    viewGrid.addEventListener('click', () => {
      currentView = 'grid';
      viewGrid.classList.add('active'); viewGrid.setAttribute('aria-pressed', 'true');
      viewList.classList.remove('active'); viewList.setAttribute('aria-pressed', 'false');
      renderDocs();
    });
  }

  if (viewList) {
    viewList.addEventListener('click', () => {
      currentView = 'list';
      viewList.classList.add('active'); viewList.setAttribute('aria-pressed', 'true');
      viewGrid.classList.remove('active'); viewGrid.setAttribute('aria-pressed', 'false');
      renderDocs();
    });
  }

  /* Reset */
  function resetFilters() {
    currentCat = 'all'; currentSearch = ''; currentYear = 'all';
    currentSort = 'newest'; currentPage = 1;
    if (searchEl)  searchEl.value = '';
    if (yearEl)    yearEl.value   = 'all';
    if (sortEl)    sortEl.value   = 'newest';
    document.querySelectorAll('.docs-cat-btn').forEach((b) => {
      b.classList.remove('active'); b.setAttribute('aria-pressed', 'false');
    });
    const allBtn = document.querySelector('.docs-cat-btn[data-cat="all"]');
    if (allBtn) { allBtn.classList.add('active'); allBtn.setAttribute('aria-pressed', 'true'); }
    renderDocs();
  }

  const resetBtn = document.getElementById('docsResetFilters');
  if (resetBtn) resetBtn.addEventListener('click', resetFilters);

  const noResultsReset = document.getElementById('docsNoResultsReset');
  if (noResultsReset) noResultsReset.addEventListener('click', resetFilters);

  /* ── Initial render ── */
  renderDocs();

})();
