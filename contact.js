'use strict';

/* ══════════════════════════════════════════════════
   BOCRA CONTACT PAGE – contact.js
   Handles: FAQ accordion, complaint form, chatbot
   ══════════════════════════════════════════════════ */

/* ── FAQ Accordion ── */
document.querySelectorAll('.faq-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const isOpen   = btn.getAttribute('aria-expanded') === 'true';
    const panelId  = btn.getAttribute('aria-controls');
    const panel    = document.getElementById(panelId);
    if (!panel) return;

    /* Close all others */
    document.querySelectorAll('.faq-q').forEach((b) => {
      b.setAttribute('aria-expanded', 'false');
      const p = document.getElementById(b.getAttribute('aria-controls'));
      if (p) p.classList.remove('open');
    });

    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('open');
    }
  });
});

/* ── Complaint form char counter ── */
const ccomplaint = document.getElementById('ccomplaint');
const charCounter = document.getElementById('charCounter');
if (ccomplaint && charCounter) {
  ccomplaint.addEventListener('input', () => {
    charCounter.textContent = ccomplaint.value.length + ' / 2000';
  });
}

/* ── Complaint form submit ── */
const contactComplaintForm = document.getElementById('contactComplaintForm');
if (contactComplaintForm) {
  contactComplaintForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('formError');
    if (errEl) { errEl.hidden = true; errEl.textContent = ''; }

    const fname    = document.getElementById('cfname')?.value.trim();
    const lname    = document.getElementById('clname')?.value.trim();
    const email    = document.getElementById('cemail')?.value.trim();
    const sector   = document.getElementById('csector')?.value;
    const complaint= document.getElementById('ccomplaint')?.value.trim();

    if (!fname || !lname || !email || !sector || !complaint) {
      if (errEl) {
        errEl.textContent = 'Please fill in all required fields.';
        errEl.hidden = false;
      }
      return;
    }

    const btn = document.getElementById('complaintSubmitBtn');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Submitting…';
    }

    setTimeout(() => {
      contactComplaintForm.innerHTML =
        '<div class="form-success" role="alert">' +
        '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="20 6 9 17 4 12"/></svg>' +
        '<h3>Complaint Submitted</h3>' +
        '<p>Thank you, ' + fname + '. We have received your complaint and will acknowledge it within 2 working days.</p>' +
        '</div>';
    }, 800);
  });
}

/* ══════════════════════════════════════════════════
   BOCRA CHATBOT – Powered by Claude AI
   ══════════════════════════════════════════════════ */

(function () {

  /* ── BOCRA Knowledge Base (from all pages) ── */
  const BOCRA_CONTEXT = `
You are BOCRA Assistant, a helpful virtual assistant for the Botswana Communications Regulatory Authority (BOCRA).
Answer questions concisely and accurately using only the information below. 
If something is not covered, direct users to call +267 316 9810 or email info@bocra.org.bw.
Keep answers brief (2-4 sentences max) and friendly.

=== ABOUT BOCRA ===
BOCRA (Botswana Communications Regulatory Authority) was established through the Communications Regulatory Authority Act, 2012 (CRA Act) on 1 April 2013.
It replaced the Broadcasting Act (Cap. 72:04) and Telecommunications Act (Cap. 72:03), creating a converged regulatory authority.
BOCRA regulates 4 sectors: Telecommunications, Broadcasting, Postal Services, and Internet Services.
There are 40+ licensed operators and 3.2 million+ subscribers protected.
Mission: To regulate the Communications sector for the promotion of competition, innovation, consumer protection and universal access.
Vision: To be a world-class communications regulator driving an inclusive, innovative, and connected Botswana.
Values: Excellence, Proactiveness, Integrity, People.
Strategic pillars: Competition, Universal Access and Service, Consumer Protection, Resource Optimisation, Talent Management, Stakeholder Engagement.

=== CONTACT INFORMATION ===
Main Switchboard: +267 316 9810
Consumer Helpline: +267 363 1200
General Enquiries Email: info@bocra.org.bw
Licensing Email: licensing@bocra.org.bw
Location: Plot 50671, Fairgrounds, Gaborone, Botswana
Office Hours: Monday to Friday, 07:30 – 16:30 (CAT)

=== COMPLAINTS PROCESS ===
Step 1: Contact your service provider first. Allow 7–14 days for them to resolve the issue.
Step 2: If unsatisfied, submit a formal complaint to BOCRA using the complaint form on the Contact page or call the Consumer Helpline.
Step 3: BOCRA acknowledges all formal complaints within 2 working days of receipt.
Simple complaints are typically resolved within 21 working days. Complex matters may take longer.
BOCRA handles complaints about: mobile and fixed-line telephone services, internet and broadband, broadcasting (TV and radio), postal services, and type approval of communications equipment.
There is NO fee to lodge a complaint with BOCRA. The service is entirely free.
For formal complaints, your contact details are required. Anonymous tip-offs about regulatory violations are accepted but cannot result in direct remedy.
You must first attempt to resolve the matter with the service provider before escalating to BOCRA.

=== LICENSING ===
BOCRA issues licences for telecommunications, internet, broadcasting, and postal services.
Required documents generally include: valid Omang (for individuals) or Certificate of Incorporation (for companies), proof of registered address, and completed application forms.
Apply through the Customer Portal online.
Licence processing times vary by type; applicants are kept informed throughout.

=== PROJECTS ===
1. Country Code Top Level Domain (.bw): BOCRA administers .bw domain registration. A Technical Advisory Committee (TAC) with 9 stakeholder members was established 28 April 2010. ISPs perform retail registration functions. Visit the TAC Action Plan for details.
2. Infrastructure Sharing: Guidelines established in collaboration with the Department of Environmental Affairs and public telecommunications operators to facilitate sharing of passive communications infrastructure among operators. Goals include reducing proliferation, promoting fair competition, and minimising costs.
3. Digital Switchover Process: Botswana participated in the ITU Regional Radiocommunications Conference (RRC 06) plan to switch to digital broadcasting. A Reference Group was established 7 February 2008. More info at http://www.godigital.org.bw/

=== DOCUMENTS & PUBLICATIONS ===
BOCRA has 84 publicly available documents across 6 categories:
- Legislation & Bills (12 documents) – e.g. CRA Act 2012, Digital Services Act 2025, Cybersecurity Act 2025
- Guidelines & Policies (18 documents) – e.g. Consumer Protection Guidelines, Infrastructure Sharing Guidelines
- Annual Reports (22 documents) – e.g. BOCRA 2025 Annual Report
- Consultation Papers (14 documents) – e.g. Draft Electronic Communications Policy 2026
- Forms & Applications (8 documents) – e.g. Know Your Customer (KYC) Form
- Statistics & Research (10 documents)
Most downloaded: BOCRA 2025 Annual Report, Digital Services Act 2025, Cybersecurity Act 2025, Consumer Protection Policy, KYC Form.
All documents are free to download from the Documents page.
Current public consultation: Draft Electronic Communications Policy 2026 — comment period closes 31 May 2026.

=== BOCRA TOOLS / SERVICES ===
- ASMS-WebCP: Online spectrum management system
- QOS Monitoring: Real-time quality of service metrics for mobile, internet, and broadcasting services
- Type Approval: Submit and track type approval applications for communications equipment
- License Verification: Instantly verify validity of any BOCRA-issued licence
- .bw Domain Registration: Register, transfer, or manage .bw domains
- Consumer Portal: Lodge and track complaints, access tariff information
- Customer Portal: Available online 24/7 for licensing, complaints, and regulatory services

=== REGULATED SECTORS ===
Telecommunications: Mobile and fixed-line operator licensing, tariff regulation, spectrum management, interconnection, QoS monitoring, consumer protection.
Internet Services: ISP regulation, broadband infrastructure, net neutrality enforcement, digital access policy.
Broadcasting: TV and radio broadcasters, content standards, frequency spectrum management, broadcast licensing.
Postal Services: Oversight of Botswana Post and licensed courier operators, universal service obligations, fair rates.
`;

  /* ── DOM references ── */
  const bubble    = document.getElementById('chatBubble');
  const messages  = document.getElementById('chatMessages');
  const input     = document.getElementById('chatInput');
  const sendBtn   = document.getElementById('chatSendBtn');
  const closeBtn  = document.getElementById('chatCloseBtn');
  const minimiseBtn = document.getElementById('chatMinimiseBtn');
  const quickReplies = document.getElementById('quickReplies');

  if (!bubble || !messages || !input || !sendBtn) return;

  let isMinimised = false;
  let conversationHistory = [];

  /* ── Minimise / restore ── */
  if (minimiseBtn) {
    minimiseBtn.addEventListener('click', () => {
      isMinimised = !isMinimised;
      bubble.classList.toggle('minimised', isMinimised);
      minimiseBtn.setAttribute('aria-label', isMinimised ? 'Restore chatbot' : 'Minimise chatbot');
      /* Swap icon between dash and restore */
      minimiseBtn.innerHTML = isMinimised
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>';
    });
  }

  /* ── Close ── */
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      bubble.style.display = 'none';
    });
  }

  /* ── Quick replies ── */
  if (quickReplies) {
    quickReplies.addEventListener('click', (e) => {
      const btn = e.target.closest('.quick-reply-btn');
      if (!btn) return;
      const msg = btn.getAttribute('data-message');
      if (msg) {
        quickReplies.style.display = 'none';
        sendMessage(msg);
      }
    });
  }

  /* ── Send on button click ── */
  sendBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    autoResizeInput();
    sendMessage(text);
  });

  /* ── Send on Enter (Shift+Enter for newline) ── */
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      autoResizeInput();
      sendMessage(text);
    }
  });

  /* ── Auto-resize textarea ── */
  input.addEventListener('input', autoResizeInput);
  function autoResizeInput() {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 80) + 'px';
  }

  /* ── Append a message bubble ── */
  function appendMessage(role, text) {
    const div = document.createElement('div');
    div.className = 'chat-msg chat-msg--' + (role === 'user' ? 'user' : 'bot');

    const p = document.createElement('p');
    /* Convert markdown-like **bold** and newlines */
    p.innerHTML = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');

    div.appendChild(p);
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }

  /* ── Typing indicator ── */
  function showTyping() {
    const div = document.createElement('div');
    div.className = 'chat-msg chat-msg--bot chat-msg--typing';
    div.id = 'chatTyping';
    div.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function hideTyping() {
    const t = document.getElementById('chatTyping');
    if (t) t.remove();
  }

  /* ── Core send function ── */
  async function sendMessage(userText) {
    if (!userText) return;

    appendMessage('user', userText);

    conversationHistory.push({ role: 'user', content: userText });

    /* Disable input while waiting */
    input.disabled  = true;
    sendBtn.disabled = true;
    showTyping();

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type':         'application/json',
          'anthropic-version':    '2023-06-01',
          'anthropic-dangerous-direct-browser-calls': 'true'
        },
        body: JSON.stringify({
          model:      'claude-sonnet-4-20250514',
          max_tokens: 512,
          system:     BOCRA_CONTEXT,
          messages:   conversationHistory
        })
      });

      if (!response.ok) {
        throw new Error('API error ' + response.status);
      }

      const data = await response.json();
      const reply = (data.content && data.content[0] && data.content[0].text)
        ? data.content[0].text.trim()
        : 'I\'m sorry, I couldn\'t get a response. Please try again or call +267 316 9810.';

      hideTyping();
      appendMessage('assistant', reply);
      conversationHistory.push({ role: 'assistant', content: reply });

    } catch (err) {
      hideTyping();
      appendMessage('assistant',
        'I\'m having trouble connecting right now. Please try again shortly, or contact us directly:\n📞 +267 316 9810\n✉️ info@bocra.org.bw'
      );
      console.error('Chatbot error:', err);
    } finally {
      input.disabled   = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

})();
