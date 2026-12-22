/* ==========================================================================
   Mohammed Basraoui — Portfolio
   data.js — contact details, projects, case studies and custom project art
   Loaded after i18n.js and before main.js
   ========================================================================== */
(function () {
  'use strict';

  var T = window.mbT;

  var EMAIL = 'basraoui.mohammed1997@gmail.com';
  var PHONE = '+212 6 80 23 93 70';
  var PHONE_HREF = 'tel:+212680239370';
  var WHATSAPP = '212680239370';
  var VCARD = 'assets/docs/Mohammed-Basraoui.vcf';
  var CV = {
    en: 'assets/docs/Mohammed-Basraoui-CV.pdf',
    fr: 'assets/docs/Mohammed-Basraoui-CV-FR.pdf'
  };

  var MARQUEE = [
    'Laravel', 'React.js', 'Node.js', 'FastAPI', 'Python', 'MySQL', 'PostgreSQL',
    'MongoDB', 'SQLite', 'Redis', 'Docker', 'Docker Compose', 'Nginx', 'REST APIs',
    'Postman', 'QA & Testing', 'n8n', 'Make', 'Zapier', 'Webhooks', 'Socket.IO',
    'JWT', 'YOLOv8', 'Java', 'Spring', 'Linux', 'Git & GitHub', 'JavaScript', 'PHP',
    'Nuxt.js', 'Tailwind CSS'
  ];

  /* ------------------------------------------------------------------------
     Custom project artwork (HTML/SVG/CSS — no external images except real
     screenshots and the YOLOv8 detection sample)
     ------------------------------------------------------------------------ */
  var ART = {
    'smart-expertise': function (lang) {
      return '' +
      '<div class="art art-smart">' +
        '<div class="art-window smart-window">' +
          '<div class="aw-top">' +
            '<div class="aw-brand"><span class="aw-logo">SE</span><span>Smart-Expertise IA</span></div>' +
            '<span class="aw-pill"><i></i>' + T('art.aiRunning', lang) + '</span>' +
          '</div>' +
          '<div class="smart-body">' +
            '<div class="smart-steps">' +
              '<div class="smart-step is-done"><b>01</b><span>' + T('art.step1', lang) + '</span></div>' +
              '<div class="smart-step is-active"><b>02</b><span>' + T('art.step2', lang) + '</span></div>' +
              '<div class="smart-step"><b>03</b><span>' + T('art.step3', lang) + '</span></div>' +
              '<div class="smart-step"><b>04</b><span>' + T('art.step4', lang) + '</span></div>' +
              '<div class="smart-step"><b>05</b><span>' + T('art.step5', lang) + '</span></div>' +
            '</div>' +
            '<div class="smart-view">' +
              '<div class="smart-photo">' +
                '<img src="assets/images/smart-detection.jpg" alt="" width="512" height="394" loading="lazy">' +
                '<span class="smart-scan"></span>' +
                '<div class="smart-detections">' +
                  '<span class="smart-det-chip"><i></i>' + T('art.aiDetection', lang) + '</span>' +
                  '<span class="smart-det-chip"><i></i>YOLOv8</span>' +
                '</div>' +
              '</div>' +
              '<div class="smart-meta"><span>YOLOv8n</span><span>640×640 · 100 epochs</span><span>21K ' + T('art.images', lang) + '</span></div>' +
            '</div>' +
            '<div class="smart-side">' +
              '<div class="smart-card"><small>' + T('art.dataset', lang) + '</small><strong>21K ' + T('art.images', lang) + '</strong><div class="smart-meter"><i></i></div></div>' +
              '<div class="smart-card is-ok"><small>' + T('art.humanLoop', lang) + '</small><div class="smart-ok"><svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg><span>' + T('art.expertSignoff', lang) + '</span></div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<span class="art-badge art-badge-mint">21K ' + T('art.images', lang) + ' · 6 ' + T('art.classes', lang) + ' · YOLOv8</span>' +
      '</div>';
    },

    'campus': function (lang) {
      return '' +
      '<div class="campus-collage">' +
        '<img class="campus-main" src="assets/images/supmti-home.webp" alt="" loading="lazy">' +
        '<span class="campus-chip"><i></i>' + T('art.campusChip', lang) + '</span>' +
        '<img class="campus-float" src="assets/images/supmti-admin.webp" alt="" loading="lazy">' +
      '</div>';
    },

    'sales-commander': function (lang) {
      var bars = [34, 52, 44, 68, 58, 78, 64, 88, 72, 94];
      var barHTML = bars.map(function (h) { return '<i style="--h:' + h + '%"></i>'; }).join('');
      return '' +
      '<div class="art art-commander">' +
        '<div class="art-window cmd-window">' +
          '<div class="aw-top">' +
            '<div class="aw-brand"><span class="aw-logo cmd-logo">SC</span><span>Sales Commander AI</span></div>' +
            '<span class="aw-pill"><i></i>' + T('art.multiAgent', lang) + '</span>' +
          '</div>' +
          '<div class="cmd-body">' +
            '<div class="cmd-main">' +
              '<div class="cmd-stats">' +
                '<div class="cmd-stat"><small>' + T('art.agents', lang) + '</small><strong>22</strong></div>' +
                '<div class="cmd-stat"><small>' + T('art.apiPaths', lang) + '</small><strong>115</strong></div>' +
                '<div class="cmd-stat"><small>' + T('art.tests', lang) + '</small><strong>47</strong></div>' +
              '</div>' +
              '<div class="cmd-panel">' +
                '<div class="cmd-panel-head"><span>' + T('art.workflowRuns', lang) + '</span><span class="cmd-legend"><i></i>' + T('art.approvalGated', lang) + '</span></div>' +
                '<div class="cmd-bars" aria-hidden="true">' + barHTML + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="cmd-side">' +
              '<div class="cmd-side-card">' +
                '<small>' + T('art.approvalGate', lang) + '</small>' +
                '<div class="cmd-approval"><span class="cmd-dot"></span><div><strong>' + T('art.proposed', lang) + '</strong><span>' + T('art.proposedSub', lang) + '</span></div></div>' +
                '<div class="cmd-approval"><span class="cmd-dot cmd-dot-mint"></span><div><strong>' + T('art.approved', lang) + '</strong><span>' + T('art.approvedSub', lang) + '</span></div></div>' +
              '</div>' +
              '<div class="cmd-side-card">' +
                '<small>' + T('art.guardrails', lang) + '</small>' +
                '<div class="cmd-agent-row"><span>RBAC</span><em>' + T('art.multiTenant', lang) + '</em></div>' +
                '<div class="cmd-agent-row"><span>MFA</span><em>TOTP</em></div>' +
                '<div class="cmd-agent-row"><span>' + T('art.auditLogs', lang) + '</span><em>' + T('art.auditOn', lang) + '</em></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<span class="art-badge art-badge-dark">' + T('art.orderPrinciple', lang) + '</span>' +
      '</div>';
    },

    'supmti-api': function (lang) {
      var check = '<svg class="icon" aria-hidden="true"><use href="#i-check"></use></svg>';
      return '' +
      '<div class="art art-api">' +
        '<div class="art-window api-window">' +
          '<div class="aw-top">' +
            '<div class="aw-brand"><span class="aw-logo api-logo">API</span><span>SUPMTI Backend API</span></div>' +
            '<span class="api-status"><i></i>Node.js · Express · MongoDB</span>' +
          '</div>' +
          '<div class="api-body">' +
            '<div class="api-tabs"><span class="is-active">REST</span><span>JWT</span><span>Socket.IO</span><span>Nodemailer</span></div>' +
            '<div class="api-code">' +
              '<span><span class="api-method">POST</span> <span class="api-path">/api/…</span> <span class="api-dim">→ 200 OK</span></span>' +
              '<span class="api-dim">{</span>' +
              '<span style="padding-left:1.2em"><span class="api-key">"authenticated"</span>: <span class="api-num">true</span>,</span>' +
              '<span style="padding-left:1.2em"><span class="api-key">"token"</span>: <span class="api-token">"eyJhbGciOiJIUzI1NiIs…"</span></span>' +
              '<span class="api-dim">}</span>' +
            '</div>' +
            '<div class="api-checks">' +
              '<span>' + check + 'JWT</span>' +
              '<span>' + check + 'Socket.IO</span>' +
              '<span>' + check + 'Nodemailer</span>' +
            '</div>' +
            '<div class="api-models">' +
              '<strong>12</strong><span>' + T('art.routeGroups', lang) + '</span>' +
              '<strong>17</strong><span>' + T('art.models', lang) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<span class="art-badge">Node.js · Express · MongoDB</span>' +
      '</div>';
    },

    'revue': function (lang) {
      return '' +
      '<div class="art art-revue">' +
        '<div class="revue-sheet">' +
          '<div class="revue-head">' +
            '<div class="revue-mast"><span>SUPMTI</span><strong>Revue</strong></div>' +
            '<span class="revue-tag">' + T('art.revueTag', lang) + '</span>' +
          '</div>' +
          '<div class="revue-roles">' +
            '<span>' + T('art.roleAuthor', lang) + '</span>' +
            '<span>' + T('art.roleReviewer', lang) + '</span>' +
            '<span>' + T('art.roleEditor', lang) + '</span>' +
            '<span>' + T('art.roleAdmin', lang) + '</span>' +
          '</div>' +
          '<div class="revue-flow">' +
            '<div class="revue-stage is-done"><small>01</small><strong>' + T('art.stageSubmit', lang) + '</strong><span>' + T('art.stageSubmitSub', lang) + '</span></div>' +
            '<div class="revue-arrow" aria-hidden="true">→</div>' +
            '<div class="revue-stage is-active"><small>02</small><strong>' + T('art.stageReview', lang) + '</strong><span>' + T('art.stageReviewSub', lang) + '</span></div>' +
            '<div class="revue-arrow" aria-hidden="true">→</div>' +
            '<div class="revue-stage"><small>03</small><strong>' + T('art.stagePublish', lang) + '</strong><span>' + T('art.stagePublishSub', lang) + '</span></div>' +
          '</div>' +
          '<div class="revue-lines" aria-hidden="true"><i></i><i></i><i></i></div>' +
        '</div>' +
        '<span class="art-badge art-badge-dark">React · Node.js · Express · MySQL</span>' +
      '</div>';
    },

    'storymotion': function (lang) {
      var frame = function (cls, num) {
        return '<div class="story-frame ' + cls + '"><i class="sf-orb"></i><i class="sf-hill"></i><i class="sf-hill sf-hill-2"></i><span>' + num + '</span></div>';
      };
      return '' +
      '<div class="art art-story">' +
        '<div class="art-window story-window">' +
          '<div class="aw-top">' +
            '<div class="aw-brand"><span class="aw-logo story-logo">SM</span><span>StoryMotion AI</span></div>' +
            '<span class="aw-pill"><i></i>' + T('art.storyPill', lang) + '</span>' +
          '</div>' +
          '<div class="story-body">' +
            '<div class="story-strip" aria-hidden="true">' +
              frame('sf-dusk', '01') + frame('sf-night', '02') + frame('sf-dawn', '03') +
            '</div>' +
            '<div class="story-steps">' +
              '<span class="is-done"><i></i>' + T('art.storyStep1', lang) + '</span>' +
              '<span class="is-done"><i></i>' + T('art.storyStep2', lang) + '</span>' +
              '<span class="is-done"><i></i>' + T('art.storyStep3', lang) + '</span>' +
              '<span class="is-active"><i></i>' + T('art.storyStep4', lang) + '</span>' +
              '<span><i></i>' + T('art.storyStep5', lang) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="story-exports">' +
            '<span>' + T('art.storyExportVideo', lang) + '</span>' +
            '<span>' + T('art.storyExportPdf', lang) + '</span>' +
            '<span>' + T('art.storyExportLicense', lang) + '</span>' +
          '</div>' +
        '</div>' +
        '<span class="art-badge art-badge-mint">' + T('art.storyBadge', lang) + '</span>' +
      '</div>';
    },

    'viralforge': function (lang) {
      var fmt = function (s) { return '00:' + (s < 10 ? '0' : '') + s; };
      var sceneRow = function (num, dim) {
        return '<div class="viral-scene' + (dim ? ' is-dim' : '') + '"><b>' + num + '</b><span>' + T('art.viralScene', lang) + ' ' + num + '</span><em>' + fmt(num * 2) + ' → ' + fmt(num * 2 + 5) + '</em></div>';
      };
      return '' +
      '<div class="art art-viral">' +
        '<div class="art-window viral-window">' +
          '<div class="aw-top">' +
            '<div class="aw-brand"><span class="aw-logo viral-logo">VF</span><span>ViralForge AI</span></div>' +
            '<span class="aw-pill"><i></i>' + T('art.viralPill', lang) + '</span>' +
          '</div>' +
          '<div class="viral-body">' +
            '<div class="viral-script">' +
              '<div class="viral-head"><small>' + T('art.viralHook', lang) + '</small><span>' + T('art.viralLangs', lang) + '</span></div>' +
              '<i class="viral-bar" style="width:92%"></i>' +
              '<i class="viral-bar" style="width:70%"></i>' +
              sceneRow(1, false) + sceneRow(2, false) + sceneRow(3, true) +
              '<div class="viral-mode"><i></i>' + T('art.viralMode', lang) + '</div>' +
            '</div>' +
            '<div class="viral-phone" aria-hidden="true">' +
              '<div class="viral-screen">' +
                '<span class="viral-ratio">9:16</span>' +
                '<span class="viral-play"></span>' +
                '<span class="viral-cap">' + T('art.viralCaption', lang) + '</span>' +
                '<i class="viral-prog"></i>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<span class="art-badge art-badge-dark">' + T('art.viralBadge', lang) + '</span>' +
      '</div>';
    },

    'leadforge': function (lang) {
      return '' +
      '<div class="art art-lead">' +
        '<div class="art-window lead-window">' +
          '<div class="aw-top">' +
            '<div class="aw-brand"><span class="aw-logo lead-logo">LF</span><span>LeadForge AI</span></div>' +
            '<span class="aw-pill"><i></i>' + T('art.leadPill', lang) + '</span>' +
          '</div>' +
          '<div class="lead-body">' +
            '<div class="lead-main">' +
              '<div class="lead-stats">' +
                '<div><small>' + T('art.leadModels', lang) + '</small><strong>46</strong></div>' +
                '<div><small>' + T('art.leadRoutes', lang) + '</small><strong>26</strong></div>' +
                '<div><small>' + T('art.leadApi', lang) + '</small><strong>9</strong></div>' +
              '</div>' +
              '<div class="lead-board">' +
                '<div class="lead-col">' +
                  '<small>' + T('art.leadCol1', lang) + '</small>' +
                  '<span class="lead-pill"><i></i>' + T('art.leadChip1', lang) + '</span>' +
                  '<span class="lead-pill"><i></i>' + T('art.leadChip2', lang) + '</span>' +
                '</div>' +
                '<div class="lead-col">' +
                  '<small>' + T('art.leadCol2', lang) + '</small>' +
                  '<span class="lead-pill is-mint"><i></i>' + T('art.leadScore', lang) + ' 92</span>' +
                  '<span class="lead-pill is-mint"><i></i>' + T('art.leadScore', lang) + ' 87</span>' +
                '</div>' +
                '<div class="lead-col">' +
                  '<small>' + T('art.leadCol3', lang) + '</small>' +
                  '<span class="lead-pill is-coral"><i></i>' + T('art.leadChip3', lang) + '</span>' +
                  '<span class="lead-pill"><i></i>' + T('art.leadChip4', lang) + '</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="lead-side">' +
              '<div class="lead-ring"><span>82</span><small>' + T('art.leadAudit', lang) + '</small></div>' +
              '<div class="lead-msg">' +
                '<small>' + T('art.leadMsg', lang) + '</small>' +
                '<i style="width:94%"></i><i style="width:78%"></i><i style="width:56%"></i>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<span class="art-badge art-badge-mint">' + T('art.leadBadge', lang) + '</span>' +
      '</div>';
    },

    'motoride': function (lang) {
      return '' +
      '<div class="art art-moto">' +
        '<div class="art-window moto-window">' +
          '<div class="aw-top">' +
            '<div class="aw-brand"><span class="aw-logo moto-logo">MR</span><span>MotoRide Oujda</span></div>' +
            '<span class="aw-pill"><i></i>' + T('art.motoPill', lang) + '</span>' +
          '</div>' +
          '<div class="moto-body">' +
            '<div class="moto-map">' +
              '<svg class="moto-route" viewBox="0 0 240 150" aria-hidden="true" focusable="false">' +
                '<path d="M28 118 C 62 82, 78 118, 108 88 S 162 48, 208 34" fill="none" stroke="rgba(255,255,255,0.13)" stroke-width="10" stroke-linecap="round"/>' +
                '<path d="M28 118 C 62 82, 78 118, 108 88 S 162 48, 208 34" fill="none" stroke="#FF5B2E" stroke-width="2.4" stroke-dasharray="1 7" stroke-linecap="round"/>' +
              '</svg>' +
              '<span class="moto-pin moto-pin-a"><i></i>' + T('art.motoPickup', lang) + '</span>' +
              '<span class="moto-pin moto-pin-b"><i></i>' + T('art.motoDrop', lang) + '</span>' +
              '<span class="moto-eta"><i></i>4 min</span>' +
            '</div>' +
            '<div class="moto-ride">' +
              '<div class="moto-fare"><small>' + T('art.motoFare', lang) + '</small><strong>35 <em>MAD</em></strong></div>' +
              '<div class="moto-steps">' +
                '<span class="is-done"><i></i>' + T('art.motoStep1', lang) + '</span>' +
                '<span class="is-active"><i></i>' + T('art.motoStep2', lang) + '</span>' +
                '<span><i></i>' + T('art.motoStep3', lang) + '</span>' +
              '</div>' +
              '<div class="moto-apps">' +
                '<span>' + T('art.motoApp1', lang) + '</span>' +
                '<span>' + T('art.motoApp2', lang) + '</span>' +
                '<span>' + T('art.motoApp3', lang) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<span class="art-badge art-badge-dark">' + T('art.motoBadge', lang) + '</span>' +
      '</div>';
    },

    'smart-school': function (lang) {
      var bars = [38, 56, 44, 72, 60, 86];
      var barHTML = bars.map(function (h) { return '<i style="--h:' + h + '%"></i>'; }).join('');
      return '' +
      '<div class="art art-school">' +
        '<div class="art-window school-window">' +
          '<div class="aw-top">' +
            '<div class="aw-brand"><span class="aw-logo school-logo">SS</span><span>Smart School AI</span></div>' +
            '<span class="aw-pill"><i></i>' + T('art.schoolPill', lang) + '</span>' +
          '</div>' +
          '<div class="school-body">' +
            '<div class="school-nav" aria-hidden="true"><i class="is-on"></i><i></i><i></i><i></i><i></i></div>' +
            '<div class="school-main">' +
              '<div class="school-roles">' +
                '<span class="is-on">' + T('art.schoolRole1', lang) + '</span>' +
                '<span>' + T('art.schoolRole2', lang) + '</span>' +
                '<span>' + T('art.schoolRole3', lang) + '</span>' +
                '<span>' + T('art.schoolRole4', lang) + '</span>' +
                '<span>' + T('art.schoolRole5', lang) + '</span>' +
              '</div>' +
              '<div class="school-panels">' +
                '<div class="school-tiles">' +
                  '<div><small>' + T('art.schoolModels', lang) + '</small><strong>13</strong></div>' +
                  '<div><small>' + T('art.schoolApi', lang) + '</small><strong>RBAC</strong></div>' +
                  '<div><small>' + T('art.schoolDash', lang) + '</small><strong>5</strong></div>' +
                '</div>' +
                '<div class="school-chart" aria-hidden="true">' + barHTML + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<span class="art-badge">' + T('art.schoolBadge', lang) + '</span>' +
      '</div>';
    }
  };

  /* ------------------------------------------------------------------------
     "More projects" card
     ------------------------------------------------------------------------ */
  var MORE = {
    items: [
      {
        name: 'MB School',
        tag: 'Laravel · React · MySQL',
        desc: {
          en: 'A multi-role school management platform: students, teachers, grades, attendance and user accounts.',
          fr: 'Une plateforme de gestion scolaire multi-rôles : étudiants, enseignants, notes, absences et comptes utilisateurs.'
        }
      },
      {
        name: 'PIESSA',
        tag: 'Laravel · Tailwind CSS · MySQL',
        desc: {
          en: 'A full-stack e-commerce platform for automotive parts, with product management and a responsive storefront.',
          fr: 'Une plateforme e-commerce full-stack de pièces automobiles : gestion des produits et interface responsive.'
        }
      },
      {
        name: 'Todo App CI/CD',
        tag: 'Java · GitHub Actions',
        desc: {
          en: 'A Java task application with an automated CI/CD pipeline on GitHub Actions.',
          fr: 'Une application de tâches en Java avec un pipeline CI/CD automatisé sur GitHub Actions.'
        },
        link: 'https://github.com/medbasraoui/todo-app-ci-cd'
      }
    ]
  };

  /* ------------------------------------------------------------------------
     Product concepts — prompt-only blueprints, NOT built or shipped
     ------------------------------------------------------------------------ */
  var CONCEPTS = [
    {
      id: 'documind',
      name: 'DocuMind AI',
      tag: 'React · Laravel · FastAPI · OCR',
      desc: {
        en: 'AI document & administration assistant: OCR, custom-schema extraction, classification and workflow automation for invoices, contracts and admin forms.',
        fr: 'Assistant IA de documents et d’administration : OCR, extraction sur schéma personnalisé, classification et automatisation des workflows pour factures, contrats et formulaires.'
      }
    },
    {
      id: 'bizpilot',
      name: 'BizPilot AI',
      tag: 'Multi-tenant SaaS · AI employee',
      desc: {
        en: 'An AI employee for small businesses that answers questions, qualifies leads and books appointments.',
        fr: 'Un employé IA pour les petites entreprises qui répond aux questions, qualifie les prospects et prend les rendez-vous.'
      }
    },
    {
      id: 'careerpilot',
      name: 'CareerPilot AI',
      tag: 'AI agent · job search',
      desc: {
        en: 'An AI job-application agent: job search, CV optimisation, application preparation and recruitment tracking.',
        fr: 'Un agent IA de candidature : recherche d’emploi, optimisation du CV, préparation des dossiers et suivi des recrutements.'
      }
    },
    {
      id: 'socialpilot',
      name: 'SocialPilot AI',
      tag: 'Content · campaigns · analytics',
      desc: {
        en: 'An AI social media manager for content, campaigns, visual design and performance analytics.',
        fr: 'Un gestionnaire IA de réseaux sociaux : contenu, campagnes, création visuelle et analyse des performances.'
      }
    },
    {
      id: 'adgenius',
      name: 'AdGenius AI',
      tag: 'Website-to-video ads',
      desc: {
        en: 'A website-to-video advertising generator that turns product pages, text and images into ready-to-run ad campaigns.',
        fr: 'Un générateur de publicités vidéo à partir d’un site : pages produit, textes et images transformés en campagnes prêtes à diffuser.'
      }
    }
  ];

  /* ------------------------------------------------------------------------
     Projects & case studies
     ------------------------------------------------------------------------ */
  var PROJECTS = [
    {
      id: 'smart-expertise',
      cat: 'ai',
      span: 7,
      title: 'Smart-Expertise IA',
      stack: ['Laravel', 'Nuxt.js', 'MySQL', 'Redis', 'FastAPI', 'YOLOv8', 'Docker Compose', 'Nginx'],
      meta: { en: 'PFE · 2026', fr: 'PFE · 2026' },
      links: [
        {
          href: 'mailto:basraoui.mohammed1997@gmail.com?subject=' + encodeURIComponent('Smart-Expertise IA — walkthrough request'),
          icon: 'mail',
          label: { en: 'Request a walkthrough', fr: 'Demander une démonstration' }
        }
      ],
      gallery: null,
      card: {
        en: {
          tagline: 'An AI-assisted automotive damage assessment platform that guides claims from the insured’s declaration to the expert’s validated report.',
          proof: '92% mAP@50 · 21,000 images · 6 classes'
        },
        fr: {
          tagline: 'Une plateforme d’expertise automobile assistée par IA qui accompagne chaque sinistre de la déclaration de l’assuré au rapport validé par l’expert.',
          proof: '92 % mAP@50 · 21 000 images · 6 classes'
        }
      },
      case: {
        en: {
          tagline: 'Final-year engineering project — an end-to-end claims workflow where computer vision proposes and human experts decide.',
          challenge: 'Automotive damage assessment is document-heavy and slow: declarations, photos, expert inspections and reports move through disconnected steps. The goal was to design a complete platform that speeds up the process without removing the expert from the decision.',
          built: 'I designed and built a multi-role web platform covering the whole claim lifecycle: declaration, AI image analysis, anti-fraud checks, repair estimation, expert validation and final report. A Laravel / Nuxt.js application orchestrates a FastAPI computer-vision service backed by Redis and a YOLOv8 model, all deployed with Docker Compose behind Nginx. An anti-fraud layer combines image hashing, EXIF metadata and GPS consistency checks to flag suspicious photos before human review.',
          outcome: 'The platform turns raw damage photos into structured, reviewable proposals. Each detection is attached to the claim, checked for anomalies and then confirmed or corrected by a certified expert — keeping the process fast, traceable and accountable. Trained and evaluated on 21,000 annotated images across 6 damage classes, the YOLOv8n detector reached 91% precision, 89% recall, 90% F1-score and 92% mAP@50.',
          highlights: [
            'Trained a YOLOv8n detector (640×640, 100 epochs) on 21,000 annotated images across 6 damage classes.',
            'Model evaluation: 91% precision, 89% recall, 90% F1-score and 92% mAP@50.',
            'Anti-fraud checks: image hashing, EXIF metadata and GPS consistency before expert review.',
            'Orchestrated Laravel, Nuxt.js, FastAPI, MySQL and Redis with Docker Compose and Nginx.',
            'Role-based access control with JWT authentication for three roles: Assuré, Expert and Admin.',
            'Human-in-the-loop workflow: the AI proposes, the expert validates and signs off the final report.'
          ],
          role: 'Final-year project (PFE) — architecture, backend, AI integration and interface.',
          note: 'Academic project — source code is private. A walkthrough can be arranged on request.'
        },
        fr: {
          tagline: 'Projet de fin d’études — un workflow de sinistre de bout en bout où la vision par ordinateur propose et où l’expert humain décide.',
          challenge: 'L’expertise automobile est lourde en documents et lente : déclarations, photos, inspections et rapports circulent par étapes déconnectées. L’objectif était de concevoir une plateforme complète qui accélère le processus sans retirer l’expert de la décision.',
          built: 'J’ai conçu et développé une plateforme web multi-rôles couvrant tout le cycle : déclaration, analyse d’images par IA, contrôles anti-fraude, estimation des réparations, validation par l’expert et rapport final. Une application Laravel / Nuxt.js orchestre un service de vision par ordinateur FastAPI adossé à Redis et à un modèle YOLOv8, le tout déployé avec Docker Compose derrière Nginx. Une couche anti-fraude combine hachage d’images, métadonnées EXIF et cohérence GPS pour signaler les photos suspectes avant la revue humaine.',
          outcome: 'La plateforme transforme des photos brutes en propositions structurées et relisibles. Chaque détection est rattachée au sinistre, contrôlée pour anomalies, puis confirmée ou corrigée par un expert agréé — pour un processus rapide, traçable et responsable. Entraîné et évalué sur 21 000 images annotées réparties en 6 classes de dommages, le détecteur YOLOv8n atteint 91 % de précision, 89 % de rappel, 90 % de F1-score et 92 % de mAP@50.',
          highlights: [
            'Entraînement d’un détecteur YOLOv8n (640×640, 100 epochs) sur 21 000 images annotées et 6 classes de dommages.',
            'Évaluation du modèle : 91 % de précision, 89 % de rappel, 90 % de F1-score et 92 % de mAP@50.',
            'Contrôles anti-fraude : hachage d’images, métadonnées EXIF et cohérence GPS avant la revue de l’expert.',
            'Orchestration de Laravel, Nuxt.js, FastAPI, MySQL et Redis avec Docker Compose et Nginx.',
            'Contrôle d’accès basé sur les rôles avec authentification JWT pour trois profils : Assuré, Expert et Admin.',
            'Workflow « human-in-the-loop » : l’IA propose, l’expert valide et signe le rapport final.'
          ],
          role: 'Projet de fin d’études (PFE) — architecture, backend, intégration IA et interface.',
          note: 'Projet académique — le code source est privé. Une démonstration peut être organisée sur demande.'
        }
      }
    },

    {
      id: 'campus',
      cat: 'platforms',
      span: 5,
      title: 'SUPMTI Digital Campus',
      stack: ['Laravel', 'React.js', 'MySQL', 'REST APIs'],
      meta: { en: '2024 — Present', fr: '2024 — Présent' },
      links: [
        {
          href: 'https://github.com/medbasraoui/supmti-oujda-web-portal',
          icon: 'github',
          external: true,
          label: { en: 'View GitHub repository', fr: 'Voir le dépôt GitHub' }
        }
      ],
      gallery: [
        {
          src: 'assets/images/supmti-home.webp',
          caption: { en: 'Public portal — home', fr: 'Portail public — accueil' },
          alt: { en: 'SUPMTI public portal home page', fr: 'Page d’accueil du portail public SUPMTI' }
        },
        {
          src: 'assets/images/supmti-admin.webp',
          caption: { en: 'Administration workspace', fr: 'Espace administration' },
          alt: { en: 'SUPMTI administration workspace', fr: 'Espace d’administration SUPMTI' }
        },
        {
          src: 'assets/images/supmti-scolarite.webp',
          caption: { en: 'Scolarité workspace', fr: 'Espace scolarité' },
          alt: { en: 'SUPMTI scolarité workspace', fr: 'Espace scolarité de SUPMTI' }
        },
        {
          src: 'assets/images/supmti-finance.webp',
          caption: { en: 'Finance workspace', fr: 'Espace finance' },
          alt: { en: 'SUPMTI finance workspace', fr: 'Espace finance de SUPMTI' }
        },
        {
          src: 'assets/images/supmti-library.webp',
          caption: { en: 'Library workspace', fr: 'Espace bibliothèque' },
          alt: { en: 'SUPMTI library workspace', fr: 'Espace bibliothèque de SUPMTI' }
        },
        {
          src: 'assets/images/supmti-communication.webp',
          caption: { en: 'Communication workspace', fr: 'Espace communication' },
          alt: { en: 'SUPMTI communication workspace', fr: 'Espace communication de SUPMTI' }
        },
        {
          src: 'assets/images/supmti-student.webp',
          caption: { en: 'Student workspace', fr: 'Espace étudiant' },
          alt: { en: 'SUPMTI student workspace', fr: 'Espace étudiant de SUPMTI' }
        },
        {
          src: 'assets/images/supmti-mobile.webp',
          caption: { en: 'Mobile preview', fr: 'Aperçu mobile' },
          alt: { en: 'SUPMTI portal mobile preview', fr: 'Aperçu mobile du portail SUPMTI' }
        }
      ],
      card: {
        en: {
          tagline: 'The digital campus of SUPMTI Oujda — one public portal and seven role-based workspaces for academic and administrative life.',
          proof: '7 role workspaces · public portal'
        },
        fr: {
          tagline: 'Le campus numérique de SUPMTI Oujda — un portail public et sept espaces métiers pour toute la vie académique et administrative.',
          proof: '7 espaces métiers · portail public'
        }
      },
      case: {
        en: {
          tagline: 'A multi-workspace platform that centralises academic and administrative operations for students, faculty and staff.',
          challenge: 'An institution’s daily life spans admissions, academic records, finance, library, communication and student support — often across spreadsheets, paper and disconnected tools. SUPMTI needed one coherent digital campus that each role could use without stepping on the others.',
          built: 'Starting from the public portal, I designed and developed role-based workspaces on a Laravel and MySQL backend with REST APIs consumed by React.js interfaces: scolarité (academic records), admissions, finance, bibliothèque (library), communication, assistance (student support) and étudiant (student portal).',
          outcome: 'Each role now gets a clear, secure workspace with the tools and data it needs, while the public portal presents the institution to prospective students. The platform is in daily production use at SUPMTI Oujda.',
          highlights: [
            'Public-facing editorial portal plus 7 authenticated role workspaces.',
            'Laravel and MySQL backend with REST APIs consumed by React.js interfaces.',
            'Role-based access control and permissioned views for staff and students.',
            'Covers academic records, admissions, finance, library, communication and student support.',
            'In daily production use by administrative teams and students at SUPMTI Oujda.'
          ],
          role: 'IT Systems & Web Development Officer — design, backend, frontend and operations.',
          note: ''
        },
        fr: {
          tagline: 'Une plateforme multi-espaces qui centralise les opérations académiques et administratives pour les étudiants, les enseignants et le personnel.',
          challenge: 'Le quotidien d’un établissement couvre les admissions, la scolarité, la finance, la bibliothèque, la communication et l’accompagnement des étudiants — souvent entre tableurs, papier et outils déconnectés. SUPMTI avait besoin d’un campus numérique cohérent, utilisable par chaque rôle sans empiéter sur les autres.',
          built: 'À partir du portail public, j’ai conçu et développé des espaces métiers sur un backend Laravel / MySQL exposant des API REST consommées par des interfaces React.js : scolarité, admissions, finance, bibliothèque, communication, assistance et étudiant.',
          outcome: 'Chaque rôle dispose désormais d’un espace clair et sécurisé avec les outils et les données dont il a besoin, tandis que le portail public présente l’établissement aux futurs étudiants. La plateforme est utilisée quotidiennement en production à SUPMTI Oujda.',
          highlights: [
            'Un portail public éditorial et 7 espaces métiers authentifiés.',
            'Backend Laravel / MySQL avec API REST consommées par des interfaces React.js.',
            'Contrôle d’accès par rôles et vues permissionnées pour le personnel et les étudiants.',
            'Couvre la scolarité, les admissions, la finance, la bibliothèque, la communication et l’assistance.',
            'Utilisée quotidiennement en production par les équipes administratives et les étudiants de SUPMTI Oujda.'
          ],
          role: 'Chargé de systèmes informatiques & développement web — conception, backend, frontend et exploitation.',
          note: ''
        }
      }
    },

    {
      id: 'sales-commander',
      cat: 'ai',
      span: 5,
      title: 'Sales Commander AI',
      stack: ['FastAPI', 'React 19', 'PostgreSQL', 'Docker Compose', 'TOTP MFA'],
      meta: { en: 'Proprietary build', fr: 'Projet propriétaire' },
      links: [
        {
          href: 'mailto:basraoui.mohammed1997@gmail.com?subject=' + encodeURIComponent('Sales Commander AI — walkthrough request'),
          icon: 'mail',
          label: { en: 'Request a private walkthrough', fr: 'Demander une démonstration privée' }
        }
      ],
      gallery: null,
      card: {
        en: {
          tagline: 'A multi-agent sales operations platform where AI agents propose, and deterministic code enforces approval before anything ships.',
          proof: '22 agents · 115 API paths · 47 tests'
        },
        fr: {
          tagline: 'Une plateforme multi-agents d’opérations commerciales où les agents IA proposent et où le code déterministe impose l’approbation avant toute action.',
          proof: '22 agents · 115 routes API · 47 tests'
        }
      },
      case: {
        en: {
          tagline: 'An AI-native operations cockpit built on one principle: models propose, deterministic code disposes.',
          challenge: 'Sales operations involve many repetitive decisions — follow-ups, research, routing, reporting. Letting language models act freely on business data is risky; doing nothing leaves teams buried in manual work. The brief was to capture the speed of agents without giving up control, traceability or security.',
          built: 'I architected a multi-tenant platform around a FastAPI backend with 115 documented API paths and a 50-table PostgreSQL schema, paired with a React 19, Vite and Tailwind front end organised in 13 workspaces. 22 specialised agents handle workflows, but every sensitive action passes through approval gates and is recorded in audit logs. Access is governed by multi-tenant RBAC and TOTP multi-factor authentication, and the whole stack runs with Docker Compose.',
          outcome: 'Sales Commander AI works as an auditable AI co-worker: agents prepare and recommend, humans approve, and deterministic code executes. The codebase ships with 47 automated tests covering core workflows.',
          highlights: [
            '115 documented API paths in FastAPI, backed by a 50-table PostgreSQL schema.',
            '13 front-end workspaces built with React 19, Vite and Tailwind CSS.',
            '22 specialised AI agents operating behind approval gates.',
            'Audit logs, multi-tenant RBAC and TOTP MFA built in from the start.',
            '47 automated tests and a reproducible Docker Compose environment.'
          ],
          role: 'Full-stack architecture, backend, agent orchestration and front end.',
          note: 'Proprietary build — live product and source code are private. A private walkthrough can be arranged on request.'
        },
        fr: {
          tagline: 'Un cockpit d’opérations commerciales natif IA, bâti sur un principe : l’IA propose, le code déterministe dispose.',
          challenge: 'Les opérations commerciales impliquent de nombreuses décisions répétitives — relances, recherche, routage, reporting. Laisser des modèles de langage agir librement sur des données métier est risqué ; ne rien faire ensevelit les équipes sous le travail manuel. L’objectif : retrouver la vitesse des agents sans renoncer au contrôle, à la traçabilité ni à la sécurité.',
          built: 'J’ai architecturé une plateforme multi-tenant autour d’un backend FastAPI (115 routes API documentées, schéma PostgreSQL de 50 tables) et d’un front-end React 19, Vite et Tailwind organisé en 13 espaces de travail. 22 agents spécialisés prennent en charge les workflows, mais chaque action sensible passe par une porte d’approbation et est inscrite dans les journaux d’audit. Les accès reposent sur un RBAC multi-tenant et une authentification multifacteur TOTP ; l’ensemble s’exécute avec Docker Compose.',
          outcome: 'Sales Commander AI fonctionne comme un collaborateur IA auditable : les agents préparent et recommandent, les humains approuvent, le code déterministe exécute. Le code est livré avec 47 tests automatisés couvrant les workflows clés.',
          highlights: [
            '115 routes API documentées avec FastAPI, adossées à un schéma PostgreSQL de 50 tables.',
            '13 espaces de travail front-end construits avec React 19, Vite et Tailwind CSS.',
            '22 agents IA spécialisés opérant derrière des portes d’approbation.',
            'Journaux d’audit, RBAC multi-tenant et MFA TOTP intégrés dès la conception.',
            '47 tests automatisés et un environnement Docker Compose reproductible.'
          ],
          role: 'Architecture full-stack, backend, orchestration des agents et front-end.',
          note: 'Projet propriétaire — le produit et le code source sont privés. Une démonstration privée peut être organisée sur demande.'
        }
      }
    },

    {
      id: 'supmti-api',
      cat: 'backend',
      span: 7,
      title: 'SUPMTI Backend API',
      stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Socket.IO', 'JWT', 'Nodemailer'],
      meta: { en: '2024 — Present', fr: '2024 — Présent' },
      links: [
        {
          href: 'https://github.com/medbasraoui/supmti-oujda-api',
          icon: 'github',
          external: true,
          label: { en: 'View on GitHub', fr: 'Voir sur GitHub' }
        }
      ],
      gallery: null,
      card: {
        en: {
          tagline: 'A production REST and real-time API for the SUPMTI digital campus — authentication, 12 route groups and 17 Mongoose models.',
          proof: '12 route groups · 17 models · JWT + Socket.IO'
        },
        fr: {
          tagline: 'Une API REST et temps réel de production pour le campus numérique SUPMTI — authentification, 12 groupes de routes et 17 modèles Mongoose.',
          proof: '12 groupes de routes · 17 modèles · JWT + Socket.IO'
        }
      },
      case: {
        en: {
          tagline: 'The backend that powers authentication, data and real-time features for the SUPMTI platform.',
          challenge: 'The campus platform needed a dependable API layer able to handle users, roles and several functional domains, send transactional emails and push live updates to connected clients.',
          built: 'I built a Node.js and Express API on MongoDB with Mongoose, structured into 12 route groups and 17 models. Authentication and authorisation rely on JWT, real-time messaging on Socket.IO, and transactional email on Nodemailer.',
          outcome: 'The API acts as the shared backend for the campus platform, exposing consistent REST endpoints and real-time channels while keeping the data model explicit and maintainable. The repository is public on GitHub.',
          highlights: [
            '12 route groups and 17 Mongoose models.',
            'JWT-based authentication and route protection.',
            'Real-time events with Socket.IO.',
            'Transactional email delivery with Nodemailer.',
            'Public repository on GitHub.'
          ],
          role: 'Backend architecture and API development.',
          note: ''
        },
        fr: {
          tagline: 'Le backend qui alimente l’authentification, les données et le temps réel de la plateforme SUPMTI.',
          challenge: 'La plateforme du campus avait besoin d’une couche API fiable, capable de gérer les utilisateurs, les rôles et plusieurs domaines fonctionnels, d’envoyer des e-mails transactionnels et de pousser des mises à jour en direct aux clients connectés.',
          built: 'J’ai développé une API Node.js / Express sur MongoDB avec Mongoose, structurée en 12 groupes de routes et 17 modèles. L’authentification et les autorisations reposent sur JWT, la messagerie temps réel sur Socket.IO et les e-mails transactionnels sur Nodemailer.',
          outcome: 'L’API sert de socle commun à la plateforme du campus : endpoints REST cohérents et canaux temps réel, avec un modèle de données explicite et maintenable. Le dépôt est public sur GitHub.',
          highlights: [
            '12 groupes de routes et 17 modèles Mongoose.',
            'Authentification et protection des routes par JWT.',
            'Événements temps réel avec Socket.IO.',
            'Envoi d’e-mails transactionnels avec Nodemailer.',
            'Dépôt public sur GitHub.'
          ],
          role: 'Architecture backend et développement d’API.',
          note: ''
        }
      }
    },

    {
      id: 'revue',
      cat: 'platforms',
      span: 7,
      title: 'SUPMTI Revue Platform',
      stack: ['React', 'Node.js', 'Express', 'MySQL'],
      meta: { en: 'Institutional project', fr: 'Projet institutionnel' },
      links: [
        {
          href: 'mailto:basraoui.mohammed1997@gmail.com?subject=' + encodeURIComponent('SUPMTI Revue Platform — walkthrough request'),
          icon: 'mail',
          label: { en: 'Request a walkthrough', fr: 'Demander une démonstration' }
        }
      ],
      gallery: null,
      card: {
        en: {
          tagline: 'An academic journal platform that manages the full editorial cycle — from article submission to peer review and publication.',
          proof: 'Submission → peer review → publication'
        },
        fr: {
          tagline: 'Une plateforme de revue académique qui gère tout le cycle éditorial — de la soumission d’articles à l’évaluation par les pairs et la publication.',
          proof: 'Soumission → évaluation → publication'
        }
      },
      case: {
        en: {
          tagline: 'A dedicated platform for running an academic journal’s editorial process.',
          challenge: 'Academic journals juggle submissions, reviewer assignments, revisions and editorial decisions over email and spreadsheets. The institution wanted a structured platform with clear roles and a traceable workflow.',
          built: 'I developed a web platform with React, Node.js, Express and MySQL where authors submit articles, reviewers evaluate them, and editors and administrators manage the process end to end.',
          outcome: 'The platform centralises the editorial workflow: every submission has a clear status, reviewers are assigned, and editors keep oversight of the whole pipeline — from submission to publication.',
          highlights: [
            'Role-based workflows for authors, reviewers, editors and administrators.',
            'Structured submission and peer-review tracking.',
            'React front end with a Node.js / Express API on MySQL.',
            'Built for an academic journal’s day-to-day editorial operations.'
          ],
          role: 'Full-stack development.',
          note: 'Private institutional project — source code and demo are not public. A walkthrough can be arranged on request.'
        },
        fr: {
          tagline: 'Une plateforme dédiée à la conduite du processus éditorial d’une revue académique.',
          challenge: 'Une revue académique jongle entre soumissions, désignation des relecteurs, révisions et décisions éditoriales, souvent par e-mail et tableurs. L’institution souhaitait une plateforme structurée avec des rôles clairs et un workflow traçable.',
          built: 'J’ai développé une plateforme web avec React, Node.js, Express et MySQL où les auteurs soumettent leurs articles, les relecteurs les évaluent, et les rédacteurs et administrateurs pilotent le processus de bout en bout.',
          outcome: 'La plateforme centralise le workflow éditorial : chaque soumission a un statut clair, les relecteurs sont assignés et les rédacteurs gardent une vue d’ensemble — de la soumission à la publication.',
          highlights: [
            'Workflows par rôles pour auteurs, relecteurs, rédacteurs et administrateurs.',
            'Suivi structuré des soumissions et de l’évaluation par les pairs.',
            'Front-end React et API Node.js / Express sur MySQL.',
            'Conçue pour les opérations éditoriales quotidiennes d’une revue académique.'
          ],
          role: 'Développement full-stack.',
          note: 'Projet institutionnel privé — le code source et la démo ne sont pas publics. Une démonstration peut être organisée sur demande.'
        }
      }
    },

    {
      id: 'storymotion',
      cat: 'ai',
      span: 5,
      title: 'StoryMotion AI',
      stack: ['Laravel 12', 'React 19', 'TypeScript', 'FastAPI', 'MySQL', 'FFmpeg', 'DomPDF'],
      meta: { en: 'MVP build · 2026', fr: 'MVP · 2026' },
      links: [
        {
          href: 'mailto:basraoui.mohammed1997@gmail.com?subject=' + encodeURIComponent('StoryMotion AI — walkthrough request'),
          icon: 'mail',
          label: { en: 'Request a walkthrough', fr: 'Demander une démonstration' }
        }
      ],
      gallery: null,
      card: {
        en: {
          tagline: 'An idea-to-film story studio: turn a one-paragraph idea into a written story, cast, storyboard, narrated illustrations and an assembled short film — with a storybook PDF.',
          proof: '13 models · 58 automated tests · MP4 + PDF export'
        },
        fr: {
          tagline: 'Un studio d’histoires animées par IA : transformez une idée en récit, distribution de personnages, storyboard, illustrations narrées et court métrage assemblé — avec un livre PDF.',
          proof: '13 modèles · 58 tests automatisés · export MP4 + PDF'
        }
      },
      case: {
        en: {
          tagline: 'An MVP story studio that takes an idea all the way to an assembled film — and labels every placeholder, preview and render honestly.',
          challenge: 'Independent creators and small studios want to turn an idea into an illustrated, narrated short film without stitching together a dozen tools — while AI generation is still unreliable enough that silent failures and fake “done” states erode trust. The product needed a complete pipeline from idea to export that stays useful even before any paid provider key is connected.',
          built: 'I built an MVP around a Laravel 12 / Sanctum API on MySQL (13 models including stories, scenes, characters, renders, licenses and a credit ledger), a React 19 / TypeScript studio and a Python FastAPI orchestrator behind a provider adapter layer. A deterministic demo writer, badged procedural placeholder art, OS speech narration and a free “Paper Puppet” 2.5D preview keep the whole flow working offline; with real keys configured, the same pipeline calls live LLM, image, TTS and image-to-video providers. FFmpeg assembles MP4 films (crossfades, music bed, 16:9 / 9:16 / 1:1), DomPDF exports storybook PDFs, and an admin console manages users, providers, jobs and costs. Every credit charge is ledgered and refunded automatically when a job fails.',
          outcome: 'The result is a working MVP where a one-paragraph idea becomes a story, cast, editable storyboard, narrated scene illustrations and a downloadable film, with an optional storybook PDF and commercial license. In demo mode everything runs end to end with clearly labelled placeholders; once provider keys are added, real models take over without changing the workflow. The codebase ships with 47 Laravel API tests and 11 Python tests covering story structure, placeholder labelling, narration, provider switching and the 2.5D motion renderer.',
          highlights: [
            'End-to-end pipeline: idea → story → cast → storyboard → illustrations → narration → MP4 film, plus storybook PDF and commercial license.',
            'Laravel 12 API (Sanctum, MySQL, 13 models) with per-scene credit ledgering and automatic refunds on failure.',
            'Python FastAPI orchestrator behind provider adapters for LLM, image, TTS and image-to-video.',
            'Free local “Paper Puppet” 2.5D cut-out animation and clearly labelled Ken Burns motion previews.',
            'Deterministic demo mode with badged placeholder art, OS speech and demo billing — no key required.',
            'Admin console for users, providers, jobs and costs; 47 Laravel + 11 Python tests.'
          ],
          role: 'Full-stack design and development — Laravel API, React studio, FastAPI orchestrator, media pipeline and admin console.',
          note: 'Self-directed MVP — runs locally in demo mode or with live provider keys; source code is private. A walkthrough can be arranged on request.'
        },
        fr: {
          tagline: 'Un studio d’histoires en MVP qui mène une idée jusqu’au film assemblé — en annonçant honnêtement chaque placeholder, aperçu et rendu.',
          challenge: 'Les créateurs indépendants et les petits studios veulent transformer une idée en court métrage illustré et narré sans jongler entre une dizaine d’outils — alors que la génération IA reste assez peu fiable pour que les échecs silencieux et les faux états « terminé » érodent la confiance. Le produit devait offrir un pipeline complet, de l’idée à l’export, utile même sans aucune clé de fournisseur payant.',
          built: 'J’ai construit un MVP autour d’une API Laravel 12 / Sanctum sur MySQL (13 modèles : histoires, scènes, personnages, rendus, licences, journal de crédits…), d’un studio React 19 / TypeScript et d’un orchestrateur Python FastAPI derrière une couche d’adaptateurs de fournisseurs. Un générateur de démo déterministe, des illustrations placeholder badgées, la synthèse vocale du système et un aperçu 2,5D gratuit « Paper Puppet » font tourner tout le parcours hors ligne ; avec de vraies clés, le même pipeline appelle les fournisseurs LLM, image, TTS et image-vers-vidéo. FFmpeg assemble les films MP4 (fondus, musique, 16:9 / 9:16 / 1:1), DomPDF exporte les livres PDF, et une console d’administration gère utilisateurs, fournisseurs, jobs et coûts. Chaque débit de crédits est journalisé et remboursé automatiquement en cas d’échec.',
          outcome: 'Le résultat est un MVP fonctionnel où une idée d’un paragraphe devient une histoire, un casting, un storyboard éditable, des illustrations narrées et un film téléchargeable, avec livre PDF et licence commerciale en option. En mode démo, tout fonctionne de bout en bout avec des placeholders clairement identifiés ; dès que des clés sont ajoutées, les vrais modèles prennent le relais sans changer le parcours. Le code est livré avec 47 tests d’API Laravel et 11 tests Python couvrant la structure du récit, le badging des placeholders, la narration, le changement de fournisseur et le rendu 2,5D.',
          highlights: [
            'Pipeline complet : idée → histoire → casting → storyboard → illustrations → narration → film MP4, plus livre PDF et licence commerciale.',
            'API Laravel 12 (Sanctum, MySQL, 13 modèles) avec suivi des crédits par scène et remboursement automatique en cas d’échec.',
            'Orchestrateur Python FastAPI derrière des adaptateurs pour LLM, image, TTS et image-vers-vidéo.',
            'Animation 2,5D locale et gratuite « Paper Puppet » (marionnettes découpées) et aperçus de mouvement Ken Burns clairement étiquetés.',
            'Mode démo déterministe : illustrations placeholder badgées, voix du système et facturation de démo — sans clé requise.',
            'Console d’administration (utilisateurs, fournisseurs, jobs, coûts) ; 47 tests Laravel + 11 tests Python.'
          ],
          role: 'Conception et développement full-stack — API Laravel, studio React, orchestrateur FastAPI, pipeline média et console d’administration.',
          note: 'MVP auto-porté — s’exécute en local en mode démo ou avec de vraies clés de fournisseurs ; le code source est privé. Une démonstration peut être organisée sur demande.'
        }
      }
    },

    {
      id: 'viralforge',
      cat: 'ai',
      span: 5,
      title: 'ViralForge AI',
      stack: ['Laravel 12', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'FFmpeg', 'Sanctum'],
      meta: { en: 'Early MVP · 2026', fr: 'MVP initial · 2026' },
      links: [
        {
          href: 'mailto:basraoui.mohammed1997@gmail.com?subject=' + encodeURIComponent('ViralForge AI — walkthrough request'),
          icon: 'mail',
          label: { en: 'Request a walkthrough', fr: 'Demander une démonstration' }
        }
      ],
      gallery: null,
      card: {
        en: {
          tagline: 'An early MVP for a vertical-video content factory: a topic goes in, a structured script and editable scene plan come out, with a real FFmpeg render job behind a Laravel API.',
          proof: '6 models · 2 queue jobs · labelled demo / live modes'
        },
        fr: {
          tagline: 'Un MVP initial de fabrique de vidéos verticales : un sujet entre, un script structuré et un plan de scènes éditables sortent, avec un vrai job de rendu FFmpeg derrière une API Laravel.',
          proof: '6 modèles · 2 jobs en file · modes démo / live assumés'
        }
      },
      case: {
        en: {
          tagline: 'An early MVP of a vertical-video content factory — script, scenes and a real FFmpeg render job behind a Laravel 12 API.',
          challenge: 'Short-form video production is repetitive: research a topic, write a hook, break it into scenes, generate visuals and voice-over, then assemble a vertical export. The goal was to prove the core pipeline — topic to script to scenes to rendered video — as a small, honest MVP rather than a polished façade over missing features.',
          built: 'I built a Laravel 12 REST API with Sanctum authentication and six models (users, projects, scripts, scenes, render jobs and credit ledger entries). Controllers cover authentication, projects, versioned scripts, editable scenes, assets and renders, with two queued jobs: AI script generation and FFmpeg video composition. The React, Vite, TypeScript and Tailwind studio is a single creator workspace in an early state. Script generation runs in a clearly labelled local demo mode by default, or through OpenAI or a local Ollama model when configured; the FFmpeg job fails explicitly when FFmpeg is unavailable instead of reporting a fake success. Subscriptions and credits are Stripe-ready but not live, and the stack runs on SQLite locally or MySQL with Docker.',
          outcome: 'ViralForge AI is a working early MVP of the production pipeline: a creator can create a project, generate and version a script, edit its scenes, queue a render and see honest provider and render states. It establishes the API, data model and queue boundaries needed to grow into the full content factory described in the brief; subscription billing, richer studio UX and broader tests remain ahead.',
          highlights: [
            'Laravel 12 REST API with Sanctum auth: 6 domain controllers, 6 models, 2 queued jobs.',
            'React + Vite + TypeScript + Tailwind creator studio in an early MVP state.',
            'AI script generation with a labelled local demo mode, OpenAI or local Ollama.',
            'Real FFmpeg composition job that fails clearly when FFmpeg is missing — never fakes a render.',
            'Stripe-ready subscriptions and credit ledger; SQLite locally, MySQL / Docker for production-style runs.',
            'Redis-ready queue configuration for AI and render workloads.'
          ],
          role: 'Backend API, media pipeline and studio front end — early MVP.',
          note: 'Early MVP — the core pipeline works; billing, studio polish and tests are incomplete. Source code is private; a walkthrough can be arranged on request.'
        },
        fr: {
          tagline: 'Un MVP initial de fabrique de contenus verticaux — script, scènes et vrai job de rendu FFmpeg derrière une API Laravel 12.',
          challenge: 'La production de vidéos courtes est répétitive : choisir un sujet, écrire un hook, découper en scènes, générer visuels et voix, puis assembler un export vertical. L’objectif était de valider le pipeline central — du sujet au script, puis aux scènes et à la vidéo rendue — sous forme d’un MVP petit et honnête, plutôt qu’une façade léchée cachant des fonctionnalités absentes.',
          built: 'J’ai développé une API REST Laravel 12 avec authentification Sanctum et six modèles (utilisateurs, projets, scripts, scènes, jobs de rendu et écritures de crédits). Les contrôleurs couvrent l’authentification, les projets, les scripts versionnés, les scènes éditables, les assets et les rendus, avec deux jobs en file : génération de script par IA et composition vidéo FFmpeg. Le studio React, Vite, TypeScript et Tailwind est un espace créateur unique encore à l’état initial. La génération de script tourne par défaut dans un mode démo local clairement étiqueté, ou via OpenAI / un modèle Ollama local si configuré ; le job FFmpeg échoue explicitement quand FFmpeg est absent au lieu de simuler un succès. Les abonnements et crédits sont prêts pour Stripe mais non activés, et la stack tourne sur SQLite en local ou MySQL avec Docker.',
          outcome: 'ViralForge AI est un MVP initial fonctionnel du pipeline de production : un créateur peut créer un projet, générer et versionner un script, modifier ses scènes, lancer un rendu en file et voir des états fournisseur et rendu honnêtes. Il pose l’API, le modèle de données et les frontières de files nécessaires pour grandir vers la fabrique de contenus complète décrite dans le brief ; facturation par abonnement, UX de studio plus riche et tests plus complets restent à venir.',
          highlights: [
            'API REST Laravel 12 avec authentification Sanctum : 6 contrôleurs métier, 6 modèles, 2 jobs en file.',
            'Studio créateur React + Vite + TypeScript + Tailwind à l’état de MVP initial.',
            'Génération de script par IA avec mode démo local étiqueté, OpenAI ou Ollama local.',
            'Vrai job de composition FFmpeg qui échoue clairement si FFmpeg manque — jamais de faux rendu.',
            'Abonnements et registre de crédits prêts pour Stripe ; SQLite en local, MySQL / Docker pour des exécutions de production.',
            'Configuration de files prête pour Redis (IA et rendu).'
          ],
          role: 'API backend, pipeline média et front-end du studio — MVP initial.',
          note: 'MVP initial — le pipeline central fonctionne ; facturation, finitions du studio et tests restent incomplets. Le code source est privé ; une démonstration peut être organisée sur demande.'
        }
      }
    },

    {
      id: 'leadforge',
      cat: 'ai',
      span: 7,
      title: 'LeadForge AI',
      stack: ['Next.js 14', 'React', 'Express', 'Prisma', 'PostgreSQL', 'OpenAI', 'Stripe'],
      meta: { en: 'Working build · 2026', fr: 'Build fonctionnel · 2026' },
      links: [
        {
          href: 'mailto:basraoui.mohammed1997@gmail.com?subject=' + encodeURIComponent('LeadForge AI — walkthrough request'),
          icon: 'mail',
          label: { en: 'Request a walkthrough', fr: 'Demander une démonstration' }
        }
      ],
      gallery: null,
      card: {
        en: {
          tagline: 'An AI-powered lead-generation and outreach SaaS: audit a prospect’s website, score leads, draft personalised messages and proposals, and track billing and referrals.',
          proof: '46 Prisma models · 26 app routes · Stripe billing'
        },
        fr: {
          tagline: 'Un SaaS de génération de prospects et de relance par IA : auditez le site d’un prospect, notez les leads, rédigez messages et propositions personnalisés, suivez facturation et parrainages.',
          proof: '46 modèles Prisma · 26 routes d’app · facturation Stripe'
        }
      },
      case: {
        en: {
          tagline: 'A working AI sales-prospecting SaaS build — from website audit to scored leads, AI-written outreach and proposals.',
          challenge: 'Freelancers and small agencies spend hours finding prospects, researching their websites and writing first-contact messages. LeadForge AI set out to compress that loop into one SaaS product: audit a prospect’s site, explain the gaps, score and prioritise leads, generate personalised outreach and proposals, and manage the resulting pipeline.',
          built: 'I built a monorepo with a Next.js 14 App Router front end (React 18, TypeScript, Tailwind, Shadcn/UI, Framer Motion, TanStack Query, Zustand, Clerk) and an Express REST API backed by Prisma and PostgreSQL (46 models). The API has nine route modules — auth, users, leads, analyze, analyzer, outreach, proposals, billing and usage — with Zod validation and Stripe billing. The web app has 26 routes: a public landing page, website audit and reports, comparisons, pricing, leaderboards, onboarding, sign-in/up, and a dashboard covering leads, CRM, outreach, proposals, analyzer, insights, billing, growth, referrals, settings and admin revenue.',
          outcome: 'The build covers phases 1–7 of the product plan: audit foundation, lead finder and scoring, comparisons and leaderboards, Stripe billing, referral and viral-growth features, the AI outreach engine (personalised messages, templates, multi-step sequences, A/B steps and campaign analytics) and guided onboarding with a product tour and activation tracking. Phase 8 — background automation jobs — and an automated test suite are the next steps before launch.',
          highlights: [
            'Monorepo: Next.js 14 app + Express API + shared Prisma and UI packages.',
            '46 Prisma models covering leads, outreach sequences, proposals, billing, referrals and onboarding.',
            'Nine API route modules with Zod validation, auth and Stripe billing.',
            'AI outreach engine: personalised messages, templates, multi-step sequences and campaign analytics.',
            'Website audit, lead scoring, proposals, leaderboards, referrals and an admin revenue dashboard.',
            '26 application routes; background automation (phase 8) and automated tests are next.'
          ],
          role: 'Full-stack architecture and development — Next.js front end, Express API, data model and product flows.',
          note: 'Working build — phases 1–7 complete; phase 8 (background jobs) and automated tests are pending, so it is not launched yet. Source code is private; a walkthrough can be arranged on request.'
        },
        fr: {
          tagline: 'Un build fonctionnel de SaaS de prospection IA — de l’audit de site aux leads notés, relances et propositions rédigées par IA.',
          challenge: 'Les indépendants et petites agences passent des heures à trouver des prospects, analyser leur site et rédiger le premier message. LeadForge AI visait à compresser cette boucle dans un seul SaaS : auditer le site d’un prospect, expliquer les lacunes, noter et prioriser les leads, générer des relances et propositions personnalisées, puis piloter le pipeline qui en découle.',
          built: 'J’ai construit un monorepo avec un front-end Next.js 14 App Router (React 18, TypeScript, Tailwind, Shadcn/UI, Framer Motion, TanStack Query, Zustand, Clerk) et une API REST Express adossée à Prisma et PostgreSQL (46 modèles). L’API expose neuf modules de routes — auth, users, leads, analyze, analyzer, outreach, proposals, billing et usage — avec validation Zod et facturation Stripe. L’application web compte 26 routes : landing publique, audit de site et rapports, comparatifs, tarifs, classements, onboarding, connexion/inscription, et un tableau de bord couvrant leads, CRM, relances, propositions, analyseur, insights, facturation, croissance, parrainages, réglages et revenus admin.',
          outcome: 'Le build couvre les phases 1 à 7 du plan produit : socle d’audit, recherche et scoring de leads, comparatifs et classements, facturation Stripe, parrainage et croissance virale, moteur de relance IA (messages personnalisés, modèles, séquences multi-étapes, étapes A/B et analytique de campagne) et onboarding guidé avec visite produit et suivi d’activation. La phase 8 — automatisations en arrière-plan — et une suite de tests automatisés sont les prochaines étapes avant un lancement.',
          highlights: [
            'Monorepo : application Next.js 14 + API Express + packages partagés Prisma et UI.',
            '46 modèles Prisma couvrant leads, séquences de relance, propositions, facturation, parrainages et onboarding.',
            'Neuf modules de routes API avec validation Zod, authentification et facturation Stripe.',
            'Moteur de relance IA : messages personnalisés, modèles, séquences multi-étapes et analytique de campagne.',
            'Audit de site, scoring de leads, propositions, classements, parrainages et tableau de bord des revenus admin.',
            '26 routes applicatives ; automatisations en arrière-plan (phase 8) et tests automatisés à venir.'
          ],
          role: 'Architecture et développement full-stack — front-end Next.js, API Express, modèle de données et parcours produit.',
          note: 'Build fonctionnel — phases 1 à 7 terminées ; phase 8 (jobs en arrière-plan) et tests automatisés en attente, donc pas encore lancé. Le code source est privé ; une démonstration peut être organisée sur demande.'
        }
      }
    },

    {
      id: 'motoride',
      cat: 'platforms',
      span: 7,
      title: 'MotoRide Oujda',
      stack: ['Laravel', 'Next.js', 'React', 'React Native', 'Expo', 'PostgreSQL', 'Redis'],
      meta: { en: 'Early prototype · 2026', fr: 'Prototype initial · 2026' },
      links: [
        {
          href: 'mailto:basraoui.mohammed1997@gmail.com?subject=' + encodeURIComponent('MotoRide Oujda — walkthrough request'),
          icon: 'mail',
          label: { en: 'Request a walkthrough', fr: 'Demander une démonstration' }
        }
      ],
      gallery: null,
      card: {
        en: {
          tagline: 'An early prototype for motorcycle ride-hailing in Oujda — a Laravel API linking riders, bikers and admins across a Next.js portal, admin dashboard and two Expo apps.',
          proof: 'Laravel + Next.js + Expo · 5 services in Docker Compose'
        },
        fr: {
          tagline: 'Un prototype initial de transport moto à Oujda — une API Laravel reliant clients, motards et admins via un portail Next.js, un tableau de bord admin et deux apps Expo.',
          proof: 'Laravel + Next.js + Expo · 5 services Docker Compose'
        }
      },
      case: {
        en: {
          tagline: 'An early prototype of a localised moto ride-hailing service — architecture, API and app scaffolding across five services.',
          challenge: 'Short motorcycle rides are part of daily transport in Oujda, especially around university areas and at peak hours, but bookings for them are informal. The project explores a localised ride-hailing service designed for local languages (Darija, Arabic, French, English), cash-first payments and low-end Android devices.',
          built: 'I scaffolded a multi-platform system: a Laravel 10 + Sanctum API on PostgreSQL (with Redis in Docker Compose) implementing registration, login, OTP verification and the core ride lifecycle — request, fetch, accept and complete — across User, Biker and Ride models. A Next.js 14 web portal provides the landing page, login/register, driver sign-up and ride screens with next-intl, Tailwind and Zustand; a React admin dashboard and Expo-based rider and driver apps exist as initial screens. Five services (Postgres, Redis, API, admin, web) are wired in Docker Compose, with architecture, API, schema and setup docs.',
          outcome: 'The prototype establishes the architecture, data model and first API flows for the product. The README roadmap is explicit: many planned features — live GPS tracking, in-app chat, Moroccan payment gateways, AI pricing and ratings — are not implemented yet. Next steps are finishing authentication, wiring the portal and mobile screens to the API, and testing the end-to-end ride flow.',
          highlights: [
            'Laravel 10 + Sanctum API with OTP verification and ride request / fetch / accept / complete endpoints.',
            'PostgreSQL data model (users, bikers, rides) with Redis and Docker Compose across five services.',
            'Next.js 14 web portal: landing, auth, driver sign-up and ride pages; next-intl and Tailwind.',
            'React admin dashboard and Expo React Native rider and driver apps at initial-screen stage.',
            'Architecture, API, database schema and setup documentation included.',
            'Early prototype: GPS tracking, chat, payments and ratings remain on the roadmap.'
          ],
          role: 'System design, Laravel API and project scaffolding across web, admin and mobile apps.',
          note: 'Early prototype — foundation and core ride endpoints only, not production-ready. Source code is private; a walkthrough can be arranged on request.'
        },
        fr: {
          tagline: 'Un prototype initial de service de moto-taxi localisé — architecture, API et socles applicatifs répartis sur cinq services.',
          challenge: 'Les trajets courts en moto font partie du transport quotidien à Oujda, surtout autour des zones universitaires et aux heures de pointe, mais leur réservation reste informelle. Le projet explore un service de moto-taxi localisé, pensé pour les langues locales (darija, arabe, français, anglais), le paiement cash et les Android d’entrée de gamme.',
          built: 'J’ai mis en place un système multiplateforme : une API Laravel 10 + Sanctum sur PostgreSQL (avec Redis dans Docker Compose) implémentant inscription, connexion, vérification OTP et le cycle de course — demande, consultation, acceptation et clôture — autour des modèles User, Biker et Ride. Un portail web Next.js 14 propose la page d’accueil, la connexion/inscription, l’inscription motard et l’écran de course avec next-intl, Tailwind et Zustand ; un tableau de bord admin React et des apps Expo client et motard existent sous forme d’écrans initiaux. Cinq services (Postgres, Redis, API, admin, web) sont reliés dans Docker Compose, avec documentation d’architecture, d’API, de schéma et d’installation.',
          outcome: 'Le prototype pose l’architecture, le modèle de données et les premiers flux API du produit. La feuille de route du README est explicite : de nombreuses fonctionnalités prévues — suivi GPS en direct, chat intégré, passerelles de paiement marocaines, tarification IA et évaluations — ne sont pas encore implémentées. Les prochaines étapes : finaliser l’authentification, relier le portail et les écrans mobiles à l’API, et tester le parcours de course de bout en bout.',
          highlights: [
            'API Laravel 10 + Sanctum avec vérification OTP et endpoints de course : demande / consultation / acceptation / clôture.',
            'Modèle PostgreSQL (users, bikers, rides) avec Redis et Docker Compose sur cinq services.',
            'Portail web Next.js 14 : accueil, auth, inscription motard et page de course ; next-intl et Tailwind.',
            'Tableau de bord admin React et apps Expo React Native client et motard à l’état d’écrans initiaux.',
            'Documentation d’architecture, d’API, de schéma de base et d’installation fournie.',
            'Prototype initial : GPS, chat, paiements et évaluations restent sur la feuille de route.'
          ],
          role: 'Conception système, API Laravel et mise en place du projet à travers le web, l’admin et les apps mobiles.',
          note: 'Prototype initial — socle et endpoints de course de base uniquement, pas prêt pour la production. Le code source est privé ; une démonstration peut être organisée sur demande.'
        }
      }
    },

    {
      id: 'smart-school',
      cat: 'platforms',
      span: 5,
      title: 'Smart School AI',
      stack: ['Laravel 12', 'React 19', 'TypeScript', 'MySQL', 'Sanctum', 'TanStack Query', 'Shadcn/UI'],
      meta: { en: 'Foundation stage · 2026', fr: 'Socle initial · 2026' },
      links: [
        {
          href: 'mailto:basraoui.mohammed1997@gmail.com?subject=' + encodeURIComponent('Smart School AI — walkthrough request'),
          icon: 'mail',
          label: { en: 'Request a walkthrough', fr: 'Demander une démonstration' }
        }
      ],
      gallery: null,
      card: {
        en: {
          tagline: 'A foundation-stage school management platform: a multi-school Laravel 12 API with roles and permissions, paired with a React 19 / TypeScript dashboard shell.',
          proof: '13 models · RBAC scaffolds · API-first foundation'
        },
        fr: {
          tagline: 'Une plateforme de gestion scolaire au stade du socle : API Laravel 12 multi-écoles avec rôles et permissions, associée à une coque de tableaux de bord React 19 / TypeScript.',
          proof: '13 modèles · socles RBAC · fondation API-first'
        }
      },
      case: {
        en: {
          tagline: 'A foundation-stage school platform — architecture, schema and core RBAC + dashboard scaffolding before the academic modules.',
          challenge: 'Schools juggle academic, financial, communication and reporting workflows across disconnected tools. Smart School AI was designed as one modular, multi-school platform with role-specific dashboards, internationalisation (English, French, Arabic RTL) and a path to AI-assisted administration — starting from a clean, documented foundation.',
          built: 'I designed the architecture, database schema, ERD, API contract and deployment notes, then scaffolded the Laravel 12 backend: a versioned /api/v1 surface with Sanctum login/logout, health and profile endpoints, users, roles, permissions and students controllers, form requests, service classes and 13 Eloquent models (schools, users, roles, permissions, students, teachers, parents, classes, departments, programs, levels, subjects) with multi-school scoping. The React 19 + TypeScript + Vite + Tailwind + Shadcn/UI front end includes auth screens (login, forgot/reset password, email verification, two-factor), an app shell with role switcher and theme toggle, dashboards for admin, finance, teacher, student and parent roles, and initial students and users screens.',
          outcome: 'The project is a working foundation: authentication, RBAC scaffolding, school-scoped models and multi-role dashboard shells are in place, backed by detailed architecture and schema documentation. The core academic, attendance, finance, communication, reporting, audit and AI modules from the plan are next — along with automated tests — before it is production-ready.',
          highlights: [
            'Architecture, database schema, ERD, API and deployment documentation written first.',
            'Laravel 12 API with Sanctum auth, roles and permissions, school-scoped models and a service layer.',
            '13 Eloquent models covering schools, users, roles, students, teachers, parents and academic structure.',
            'React 19 + TypeScript + Vite + Tailwind + Shadcn/UI front end with auth screens and light/dark theme.',
            'Role dashboards for admin, finance, teacher, student and parent; students and users screens started.',
            'Foundation stage: academic, finance, reporting and AI modules, plus tests, come next.'
          ],
          role: 'Architecture, data model, Laravel API foundation and React front-end shell.',
          note: 'Foundation stage — architecture and core scaffolding, not a finished product. Source code is private; a walkthrough can be arranged on request.'
        },
        fr: {
          tagline: 'Une plateforme scolaire au stade du socle — architecture, schéma et premiers modules RBAC + tableaux de bord avant les modules académiques.',
          challenge: 'Les établissements scolaires jonglent entre workflows académiques, financiers, de communication et de reporting dans des outils déconnectés. Smart School AI a été conçu comme une plateforme modulaire multi-écoles, avec tableaux de bord par rôle, internationalisation (anglais, français, arabe RTL) et une trajectoire vers l’administration assistée par IA — en partant d’un socle propre et documenté.',
          built: 'J’ai conçu l’architecture, le schéma de base, l’ERD, le contrat d’API et les notes de déploiement, puis le socle backend Laravel 12 : une surface /api/v1 versionnée avec connexion/déconnexion Sanctum, endpoints santé et profil, contrôleurs users, roles, permissions et students, form requests, services et 13 modèles Eloquent (écoles, utilisateurs, rôles, permissions, élèves, enseignants, parents, classes, départements, programmes, niveaux, matières) avec cloisonnement multi-écoles. Le front-end React 19 + TypeScript + Vite + Tailwind + Shadcn/UI comprend les écrans d’auth (connexion, mot de passe oublié/réinitialisation, vérification d’e-mail, double facteur), une coque applicative avec sélecteur de rôle et thème clair/sombre, des tableaux de bord admin, finance, enseignant, élève et parent, et des écrans initiaux de gestion des élèves et utilisateurs.',
          outcome: 'Le projet est un socle fonctionnel : authentification, socles RBAC, modèles cloisonnés par école et coques de tableaux de bord multi-rôles sont en place, appuyés par une documentation d’architecture et de schéma détaillée. Les modules académiques, présences, finance, communication, reporting, audit et IA du plan restent à construire — ainsi que les tests automatisés — avant une mise en production.',
          highlights: [
            'Documentation d’architecture, de schéma de base, d’ERD, d’API et de déploiement rédigée en premier.',
            'API Laravel 12 avec auth Sanctum, rôles et permissions, modèles cloisonnés par école et couche de services.',
            '13 modèles Eloquent couvrant écoles, utilisateurs, rôles, élèves, enseignants, parents et structure académique.',
            'Front-end React 19 + TypeScript + Vite + Tailwind + Shadcn/UI avec écrans d’auth et thème clair/sombre.',
            'Tableaux de bord par rôle : admin, finance, enseignant, élève et parent ; écrans élèves et utilisateurs amorcés.',
            'Stade du socle : modules académiques, finance, reporting et IA, ainsi que les tests, à venir.'
          ],
          role: 'Architecture, modèle de données, socle d’API Laravel et coque front-end React.',
          note: 'Stade du socle — architecture et premiers modules, pas un produit fini. Le code source est privé ; une démonstration peut être organisée sur demande.'
        }
      }
    }
  ];

  window.MB_DATA = {
    EMAIL: EMAIL,
    PHONE: PHONE,
    PHONE_HREF: PHONE_HREF,
    WHATSAPP: WHATSAPP,
    VCARD: VCARD,
    CV: CV,
    MARQUEE: MARQUEE,
    MORE: MORE,
    CONCEPTS: CONCEPTS,
    PROJECTS: PROJECTS,
    ART: ART
  };
})();
