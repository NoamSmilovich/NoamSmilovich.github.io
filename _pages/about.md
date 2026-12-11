---
permalink: /
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}

<section class="home-hero">
  <canvas class="home-hero__viz" aria-hidden="true"></canvas>
  <div class="home-hero__content">
    <h1 class="home-hero__title">I work on robot learning through contact.</h1>
    <p class="home-hero__bio">
      I'm a PhD student in Computer Science at Texas Tech University, advised by
      <a href="https://www.depts.ttu.edu/cs/faculty/Stas_tiomkin/stastiomkin.php">Dr.&nbsp;Stas&nbsp;Tiomkin</a> in the
      <a href="https://ci2ttu.github.io/">CI&sup2;&nbsp;Lab</a>.
    </p>
    <p class="home-hero__lead">
      Contact makes a robot's dynamics hybrid: smooth motion punctuated by sudden impacts. I use hybrid
      dynamical systems theory to turn the physics simulator itself into a model for model-based reinforcement
      learning and information-theoretic control, and going forward I want to learn such models directly
      from experience.
    </p>
    <div class="home-hero__areas">
      <span class="chip">Robot Learning</span>
      <span class="chip">Hybrid Dynamical Systems</span>
      <span class="chip">Model-Based RL</span>
      <span class="chip">Physics Simulation</span>
      <span class="chip">Information-Theoretic Control</span>
    </div>
  </div>
</section>

<div class="section-head">
  <h2>Research highlights</h2>
  <a class="section-head__link" href="{{ '/publications/' | relative_url }}">All publications <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
</div>
<div class="research-clips">
  <figure class="research-clip clip">
    <div class="research-clip__media">
      <video muted loop playsinline preload="metadata" poster="{{ '/images/research/mbrl-g1.jpg' | relative_url }}" aria-label="A Unitree G1 humanoid running in simulation">
        <source src="{{ '/images/research/mbrl-g1.mp4' | relative_url }}" type="video/mp4">
      </video>
      <button class="clip__toggle" type="button" aria-label="Pause video"><i class="fas fa-pause" aria-hidden="true"></i></button>
    </div>
    <figcaption>
      <strong>Unitree G1 humanoid</strong> running with a policy trained by saltation-corrected SHAC.
      <a href="https://arxiv.org/abs/2612.17195">Model-Based RL Through Hybrid Transitions</a>
    </figcaption>
  </figure>
  <figure class="research-clip clip">
    <div class="research-clip__media">
      <video muted loop playsinline preload="metadata" poster="{{ '/images/research/mbrl-contacts.jpg' | relative_url }}" aria-label="A Unitree Go1 quadruped in slow motion, with a ring at every new contact">
        <source src="{{ '/images/research/mbrl-contacts.mp4' | relative_url }}" type="video/mp4">
      </video>
      <button class="clip__toggle" type="button" aria-label="Pause video"><i class="fas fa-pause" aria-hidden="true"></i></button>
    </div>
    <figcaption>
      <strong>Unitree Go1 in slow motion</strong>, with a ring at every new contact.
      <a href="https://arxiv.org/abs/2612.17195">Model-Based RL Through Hybrid Transitions</a>
    </figcaption>
  </figure>
  <figure class="research-clip clip">
    <div class="research-clip__media">
      <video muted loop playsinline preload="metadata" poster="{{ '/images/research/empowerment-pogo.jpg' | relative_url }}" aria-label="Three pogo hoppers pushed down, not at all, and up: the pushed-up one touches down later and the pushed-down one earlier">
        <source src="{{ '/images/research/empowerment-pogo.mp4' | relative_url }}" type="video/mp4">
      </video>
      <button class="clip__toggle" type="button" aria-label="Pause video"><i class="fas fa-pause" aria-hidden="true"></i></button>
    </div>
    <figcaption>
      <strong>Pogo hoppers</strong>: a small push moves when each one touches down.
      <a href="https://arxiv.org/abs/2612.09137">Empowerment in Hybrid Dynamical Systems</a>
    </figcaption>
  </figure>
</div>

{% if site.data.news.size > 0 %}
<div class="section-head"><h2>News</h2></div>
<ul class="news">
  {% for n in site.data.news limit: 5 %}
  <li class="news__item">
    <span class="news__date">{{ n.date }}</span>
    <div class="news__body">{{ n.text | markdownify | remove: '<p>' | remove: '</p>' | strip }}</div>
  </li>
  {% endfor %}
</ul>
{% endif %}

{% if site.data.awards.size > 0 %}
<div class="section-head"><h2>Awards &amp; Honors</h2></div>
<ul class="news">
  {% for a in site.data.awards %}
  <li class="news__item">
    <span class="news__date">{{ a.date }}</span>
    <div class="news__body"><strong>{{ a.title }}</strong>{% if a.org %} · {{ a.org }}{% endif %}</div>
  </li>
  {% endfor %}
</ul>
{% endif %}

<div class="section-head">
  <h2>Beyond research</h2>
  <a class="section-head__link" href="{{ '/gallery/' | relative_url }}">See the gallery <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
</div>
<p class="beyond-lead">
  Outside the lab, you'll usually find me traveling and hiking, hanging out with my dog, or on the
  pickleball court. I like staying active, exploring new places, and taking pretty pictures along the way.
</p>
<div class="photo-grid">
  <figure class="photo"><a href="{{ '/gallery/' | relative_url }}"><img src="{{ '/images/gallery/IMG_1910.jpeg' | relative_url }}" alt="My dog at golden hour" loading="lazy"></a></figure>
  <figure class="photo"><a href="{{ '/gallery/' | relative_url }}"><img src="{{ '/images/gallery/IMG_8104.jpeg' | relative_url }}" alt="Out on a hike" loading="lazy"></a></figure>
  <figure class="photo"><a href="{{ '/gallery/' | relative_url }}"><img src="{{ '/images/gallery/IMG_7171.jpeg' | relative_url }}" alt="Among the redwoods" loading="lazy"></a></figure>
  <figure class="photo"><a href="{{ '/gallery/' | relative_url }}"><img src="{{ '/images/gallery/IMG_8900.jpeg' | relative_url }}" alt="A summit view" loading="lazy"></a></figure>
</div>

<script src="/assets/js/hero-lorenz.js" defer></script>
<script src="{{ '/assets/js/clips.js' | relative_url }}" defer></script>

