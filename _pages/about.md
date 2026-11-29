---
layout: cinematic
title: Shuaicheng Zhang
permalink: /
description: Shuaicheng Zhang works on reinforcement learning and agent memory at LinkedIn. His Ph.D. research at Virginia Tech focused on learning from evolving networks and multimodal signals.
---

<section id="about" class="intro-shell section-shell" aria-labelledby="hero-title">
  <div class="intro-copy">
    <div class="identity">
      {% include cinematic-image.liquid path="/assets/img/profile-2026.png" alt="Shuaicheng Zhang" width=120 height=150 sizes="(max-width: 620px) 88px, 120px" loading="eager" %}
      <div><strong>AI Engineer at LinkedIn</strong><span>Ph.D. · Virginia Tech</span></div>
    </div>
    <h1 id="hero-title">Shuaicheng Zhang</h1>
    <p class="intro-bio">Hi, I’m Shuaicheng. I’m an AI engineer at <a href="https://www.linkedin.com/">LinkedIn</a> working on <a href="#path-rl">reinforcement learning and memory</a> for LLM agents. I did my Ph.D. in Computer Science at <a href="https://cs.vt.edu/">Virginia Tech</a> with <a href="https://cs.vt.edu/people/faculty/dawei-zhou.html">Prof. Dawei Zhou</a>, working on evolving networks and multimodal data.</p>
    <p class="intro-bio">I’m interested in what agents can contribute to <a href="#path-discovery">scientific discovery</a>, from choosing the next experiment to <a href="#path-rsi">revising how they learn</a> when a result surprises them.</p>
    <div class="intro-links"><a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}">Google Scholar ↗</a><a href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username }}">LinkedIn ↗</a><a href="{{ '/assets/pdf/cv.pdf' | relative_url }}">CV ↗</a><a href="mailto:{{ site.data.socials.email }}">Email ↗</a></div>
  </div>
  {% include research-atlas.liquid %}
</section>

<section class="research-section section-space" id="research" aria-labelledby="research-title">
  <div class="section-shell">
    <p class="section-number">01 / Research</p>
    <div class="section-heading" id="path-knowledge"><h2 id="research-title">Open questions</h2><p>My papers report results. These are small thought experiments about what I’d like to understand next.</p></div>
    <div class="study-grid">
      {% for path in site.data.research_paths %}
        <details id="path-{{ path.key }}" class="study" data-study="{{ path.key }}"{% if forloop.first %} open{% endif %}>
          <summary><span class="study-index">{{ forloop.index | prepend: '0' }}</span><span class="study-title"><span class="field-label">{{ path.label }}</span><strong>{{ path.question }}</strong></span><span class="fold-mark" aria-hidden="true"></span></summary>
          <div class="study-body"><p class="study-description">{{ path.description }}</p>
          <figure class="study-figure">
            <div class="study-parameter" hidden><span>{{ path.parameter }}</span><div role="group" aria-label="{{ path.parameter }}">{% for option in path.options %}<button type="button" data-case="{{ forloop.index0 }}" aria-pressed="{% if forloop.first %}true{% else %}false{% endif %}">{{ option }}</button>{% endfor %}</div></div>
            <canvas data-diagram="{{ path.key }}" aria-hidden="true"></canvas>
            <figcaption><ol class="study-stages">{% for stage in path.stages %}<li><strong>{{ stage.label }}</strong> <span>{{ stage.caption }}</span>{% if stage.alternate %}<small data-alternate><b>{{ path.options[1] }}:</b> <span>{{ stage.alternate }}</span></small>{% endif %}</li>{% endfor %}</ol>
              <div class="study-player" hidden><div class="study-steps" role="group" aria-label="Stages: {{ path.short }}">{% for stage in path.stages %}<button type="button" data-stage="{{ forloop.index0 }}" aria-pressed="{% if forloop.first %}true{% else %}false{% endif %}">{{ stage.label }}</button>{% endfor %}</div>
                <button class="study-play" type="button" aria-label="Pause this sequence" title="Pause this sequence"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path class="seq-pause" d="M7 4v12M13 4v12"/><path class="seq-play" d="m6 3 10 7-10 7Z"/></svg></button>
              </div><p class="study-caption" hidden></p></figcaption>
          </figure>
          </div>
        </details>
      {% endfor %}
    </div>
  </div>
</section>

<section class="news-section section-space" id="news" aria-labelledby="news-title">
  <div class="section-shell">
    <div class="section-heading"><p class="section-number">02 / Updates</p><h2 id="news-title">Recent news</h2></div>
    <div class="news-ledger">
      <p><time datetime="2026-08">Aug 2026</time><span>Paper</span><a href="#zhang2026_agentpdm">AgentPDM accepted at CIKM 2026 ↗</a></p>
      <p><time datetime="2026-06">Jun 2026</time><span>Paper</span><a href="#zhang2026_captain">CAPTAIN published in Transactions on Machine Learning Research ↗</a></p>
      <p><time datetime="2026-05">May 2026</time><span>Milestone</span><strong>Passed my final defense and officially became Dr. Shuaicheng Zhang!</strong></p>
      <p id="snn-talk"><time datetime="2026-04">Apr 2026</time><span>Talk</span><strong>Gave a talk at the Virginia Tech SNN Group on an agentic co-design system for hypothesis generation in spiking neural network (SNN) design.</strong></p>
    </div>
    <details class="news-history reveal"><summary>Earlier moments <span class="expand-sign" aria-hidden="true">+</span></summary><div class="history-grid">
      <p><time>January 2026</time>Gave an invited talk at Microsoft Research on open-world graph learning.</p>
      <p><time>January 2026</time>Started an ORNL internship on GraphRAG for scientific discovery.</p>
      <p><time>December 2025</time>Presented a NeurIPS 2025 poster in San Diego.</p>
      <p><time>September 2025</time>One paper accepted at NeurIPS 2025.</p>
      <p><time>July 2025</time>KDD Best Paper Award, Datasets &amp; Benchmarks track.</p>
      <p><time>June 2025</time>Joined Microsoft Research to work on GNNs for database foundation models.</p>
      <p><time>May 2025</time>Paper accepted at KDD Datasets &amp; Benchmarks. Recognized as an Excellent Reviewer, Top 25%.</p>
      <p><time>December 2024</time>Outstanding Reviewer, Top 10%, KDD 2025 August Track.</p>
      <p><time>October 2024</time>One paper accepted at IEEE BigData 2024.</p>
      <p><time>July 2024</time>One paper accepted at KDD 2025.</p>
      <p><time>September 2023</time>One paper accepted at ICAIF 2023 with an oral presentation.</p>
      <p><time>July 2023</time>Presented at ICML 2023 in Honolulu.</p>
      <p><time>May 2023</time>Joined MIT–IBM Watson AI Lab. One paper accepted at ICML.</p>
      <p><time>April 2023</time>Received an Amazon ML Day travel grant.</p>
      <p><time>March 2023</time>Selected as a CCI Cyber Innovation Scholar.</p>
      <p><time>October 2022</time>Attended CIKM and received an NSF travel award.</p>
      <p><time>June 2022</time>Served as Publicity Chair of the first TrustLOG workshop at CIKM.</p>
      <p><time>April 2022</time>One paper accepted at Findings of NAACL.</p>
    </div></details>
  </div>
</section>

<section class="publications-section section-space" id="publications" aria-labelledby="papers-title">
  <div class="section-shell">
    <div class="heading-with-link reveal"><div class="section-heading"><p class="section-number">03 / Bibliography</p><h2 id="papers-title">Publications</h2></div><a class="text-link" href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}" target="_blank" rel="noopener noreferrer">Google Scholar <span aria-hidden="true">↗</span></a></div>
    {% include figure-notebook.liquid %}
    <a class="award-note reveal" href="#lin2025_h2gb"><span class="award-symbol" aria-hidden="true">✳</span><div><p class="eyebrow">KDD 2025 · Best Paper · Datasets &amp; Benchmarks</p><p>When Heterophily Meets Heterogeneity</p></div><span aria-hidden="true">↗</span></a>
    <div class="publication-collection" id="all-publications">
      <h3>Paper index</h3>
      <div class="filter-bar" data-filters hidden>
        <div role="group" aria-label="Filter publications by research topic">
          <button type="button" data-filter="all" aria-pressed="true">All papers</button>
          <button type="button" data-filter="graphs" aria-pressed="false">Graph learning</button>
          <button type="button" data-filter="agents" aria-pressed="false">Agentic systems</button>
          <button type="button" data-filter="signals" aria-pressed="false">Forecasting</button>
        </div>
        <output aria-live="polite" data-paper-count></output>
      </div>
      <div class="publication-list">{% bibliography --template bib-cinematic %}</div>
    </div>
  </div>
</section>

<section class="journey-section section-space" id="internship" aria-labelledby="journey-title">
  <div class="section-shell journey-grid">
    <div class="journey-heading section-heading reveal"><p class="section-number">04 / Experience</p><h2 id="journey-title">Experience</h2><p>I recently completed my Ph.D. in Computer Science at Virginia Tech, advised by Dr. Dawei Zhou at the Sanghani Center.</p><a class="text-link" href="#cv">View my CV <span aria-hidden="true">↗</span></a></div>
    <div class="experience-list">
      <article class="experience-item experience-current reveal"><span class="experience-year">Now</span><div class="experience-logo linkedin-logo" aria-hidden="true">in</div><div><h3>LinkedIn</h3><p>AI Engineer</p><span>Agent memory · Reinforcement learning · Recursive self-improvement</span></div></article>
      <article class="experience-item reveal"><span class="experience-year">2026</span><img class="experience-logo" src="{{ '/assets/img/logos/ornl.png' | relative_url }}" alt="" loading="lazy" width="64" height="64"><div><h3>Oak Ridge National Laboratory</h3><p>Research Intern</p><span>GraphRAG for scientific discovery</span></div></article>
      <article class="experience-item reveal"><span class="experience-year">2025</span><img class="experience-logo" src="{{ '/assets/img/logos/microsoft.png' | relative_url }}" alt="" loading="lazy" width="64" height="64"><div><h3>Microsoft Research</h3><p>Research Intern</p><span>GNNs for database foundation models</span></div></article>
      <article class="experience-item reveal"><span class="experience-year">2023</span><img class="experience-logo" src="{{ '/assets/img/logos/ibm.png' | relative_url }}" alt="" loading="lazy" width="64" height="64"><div><h3>MIT–IBM Watson AI Lab</h3><p>Research Intern</p><span>Deep graph generative models</span></div></article>
      <article class="experience-item reveal"><span class="experience-year">2021</span><img class="experience-logo" src="{{ '/assets/img/logos/deloitte.png' | relative_url }}" alt="" loading="lazy" width="64" height="64"><div><h3>Deloitte AI</h3><p>NLP Research Intern</p><span>Natural language processing</span></div></article>
      <article class="experience-item reveal"><span class="experience-year">2017</span><img class="experience-logo" src="{{ '/assets/img/logos/hundsun.png' | relative_url }}" alt="" loading="lazy" width="64" height="64"><div><h3>Hundsun Technologies</h3><p>Software Engineer Intern</p><span>Trust systems engineering</span></div></article>
    </div>
  </div>
</section>

<section class="cats-section section-space" id="cats" aria-labelledby="cats-title">
  <div class="section-shell">
    <div class="heading-with-link reveal"><div class="section-heading"><h2 id="cats-title">Miscellaneous</h2><p class="section-description">At home with Jojo and Joy.</p></div></div>
    <div class="cat-gallery">
      <figure class="cat-photo reveal">{% include cinematic-image.liquid path="/assets/img/cats/jojo.jpg" alt="Jojo relaxing at home" %}<figcaption><strong>Jojo</strong><span>Chief Comfort Officer</span></figcaption></figure>
      <figure class="cat-photo reveal">{% include cinematic-image.liquid path="/assets/img/cats/joy.jpg" alt="Joy relaxing at home" %}<figcaption><strong>Joy</strong><span>Director of Curiosity</span></figcaption></figure>
    </div>
    <details class="cat-extras"><summary>A few more moments <span aria-hidden="true">+</span></summary><div class="cat-gallery"><figure class="cat-photo">{% include cinematic-image.liquid path="/assets/img/cats/1.jpg" alt="A quiet moment with one of my cats" %}<figcaption><strong>Deep focus.</strong></figcaption></figure><figure class="cat-photo">{% include cinematic-image.liquid path="/assets/img/cats/2.jpg" alt="One of my cats keeping an eye on things" %}<figcaption><strong>System monitoring.</strong></figcaption></figure></div></details>
  </div>
</section>

<section class="visitors-section section-space" id="visitors" aria-labelledby="visitors-title">
  <div class="section-shell visitor-grid">
    <div class="section-heading reveal"><h2 id="visitors-title">Visitor map</h2><a class="text-link" href="https://mapmyvisitors.com/web/1bygl" target="_blank" rel="noopener noreferrer">Explore the visitor map <span aria-hidden="true">↗</span></a></div>
    <div class="visitor-map reveal" data-visitor-map><div class="map-shell"><script defer type="text/javascript" id="mapmyvisitors" src="https://mapmyvisitors.com/map.js?d=oDYSsGlQS3Ozmpt9A1tmVGUazl680ppRGgpmjQVzkr8&cl=ffffff&w=a"></script><noscript><p>The live map needs JavaScript. <a href="https://mapmyvisitors.com/web/1bygl">View visitor history.</a></p></noscript></div><p class="map-caption">Our global community <span>MapMyVisitors</span></p></div>
  </div>
</section>

<section class="contact-section dark-stage section-space" id="contact" aria-labelledby="contact-title">
  <div class="section-shell">
    <h2 id="contact-title">Get in touch</h2><p class="contact-note">I welcome collaborations on how agents select evidence, learn from feedback, and use domain knowledge to investigate scientific questions.</p><a class="contact-email reveal" href="mailto:{{ site.data.socials.email }}">{{ site.data.socials.email }} <span aria-hidden="true">↗</span></a>
    <div class="contact-bottom reveal"><div class="profile-links"><a href="https://www.linkedin.com/in/{{ site.data.socials.linkedin_username }}" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a><a href="https://scholar.google.com/citations?user={{ site.data.socials.scholar_userid }}" target="_blank" rel="noopener noreferrer">Google Scholar <span aria-hidden="true">↗</span></a><a href="#visitors">Visitor map <span aria-hidden="true">↗</span></a></div><div id="cv" class="cv-actions"><a class="button button-glass" href="{{ '/assets/pdf/cv.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">Curriculum vitae <span aria-hidden="true">↗</span></a><button class="cv-preview-toggle text-link light-link" type="button" data-cv-toggle aria-expanded="false" aria-controls="cv-preview">Preview CV</button></div></div>
    <div id="cv-preview" class="cv-preview" hidden><iframe title="Shuaicheng Zhang curriculum vitae" data-src="{{ '/assets/pdf/cv.pdf' | relative_url }}" loading="lazy"></iframe><p><a href="{{ '/assets/pdf/cv.pdf' | relative_url }}">Open the PDF directly</a> if the preview is unavailable.</p></div>
  </div>
</section>
