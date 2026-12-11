---
title: "CV"
permalink: /cv/
layout: splash
description: "Curriculum vitae of Noam Smilovich — PhD student in Computer Science at Texas Tech working on robot learning through contact."
redirect_from:
  - /resume
---

{% include base_path %}

<div class="cv">

  <div class="cv__top">
    <div>
      <h1 class="cv__name">Curriculum Vitae</h1>
      <p class="cv__contact">
        <a href="mailto:Noam.Smilovich@ttu.edu">Noam.Smilovich@ttu.edu</a>
        <span>·</span> <a href="https://www.linkedin.com/in/noam-smilovich/">LinkedIn</a>
        <span>·</span> <a href="https://github.com/NoamSmilovich">GitHub</a>
        <span>·</span> <a href="https://scholar.google.com/citations?user=bF83BPQAAAAJ&hl=en">Google Scholar</a>
      </p>
    </div>
    <a class="btn-accent cv__dl" href="{{ '/files/CV_Noam_Smilovich.pdf' | relative_url }}" download>
      <i class="fas fa-download" aria-hidden="true"></i> Download PDF
    </a>
  </div>

  <section class="cv__section">
    <h2>About Me</h2>
    <p>
      I am a PhD student in Computer Science working on robot learning through contact. I use hybrid dynamical
      systems theory to get correct gradients out of physics simulators, and apply them to reinforcement learning
      and information-theoretic control.
    </p>
  </section>

  <section class="cv__section">
    <h2>Education</h2>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">PhD in Computer Science</span><span class="cv__date">2025 – 2029 (expected)</span></div>
      <div class="cv__sub">Texas Tech University · Lubbock, TX</div>
      <ul><li>Advisor: Dr. Stas Tiomkin</li></ul>
    </div>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">MSc in Software Engineering</span><span class="cv__date">2022 – 2024</span></div>
      <div class="cv__sub">San José State University · San José, CA</div>
      <ul>
        <li>Thesis: <em>Data-Driven Control of Acoustic Waves Using Movable and Flexible Scatterers</em></li>
        <li>Thesis Advisor: Dr. Stas Tiomkin</li>
      </ul>
    </div>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">MSc in Electrical and Electronics Engineering</span><span class="cv__date">2017 – 2020</span></div>
      <div class="cv__sub">Tel Aviv University · Tel Aviv, Israel</div>
      <ul>
        <li>Thesis: <em>Ka-Band Power Amplifier and Digitally Controlled Attenuator in CMOS 130nm</em></li>
        <li>Thesis Advisor: Prof. Eran Socher</li>
      </ul>
    </div>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">BSc in Electrical and Electronics Engineering</span><span class="cv__date">2014 – 2018</span></div>
      <div class="cv__sub">Tel Aviv University · Tel Aviv, Israel</div>
    </div>
  </section>

  <section class="cv__section">
    <h2>Research Experience</h2>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Research Assistant</span><span class="cv__date">2025 – Present</span></div>
      <div class="cv__sub">Computational Intelligence, Control &amp; Information Lab, Texas Tech University · Lubbock, TX</div>
      <ul>
        <li>Showed that the contact-timing error in standard automatic differentiation compounds with every contact, and derived the correction for any number of contacts using hybrid systems theory.</li>
        <li>Extended the correction to closed-loop policies and built it into MuJoCo MJX's backward pass in JAX, leaving forward physics unchanged.</li>
        <li>Replaced backprop through MJX's contact solver with implicit differentiation to reduce training time and GPU memory.</li>
        <li>Trained Unitree Go1 quadruped and G1 humanoid locomotion policies in simulation with model-based RL (SHAC), and validated design choices with ablation studies.</li>
        <li>Used the corrected gradients to compute empowerment, a reward-free control objective, in contact-rich systems.</li>
      </ul>
    </div>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Research Assistant</span><span class="cv__date">2024</span></div>
      <div class="cv__sub">Computational Intelligence Lab, San José State University · San José, CA</div>
      <ul><li>Co-first-authored an ICRA 2025 paper on robotic control of acoustic waves: learned a latent dynamics model and planned through it with MPC, outperforming a Neural ODE baseline with the same parameter count.</li></ul>
    </div>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Research Assistant</span><span class="cv__date">2017 – 2020</span></div>
      <div class="cv__sub">Faculty of Engineering, Tel Aviv University · Israel</div>
      <ul><li>Designed RFICs as part of a research group, with circuits sent for tape-out, followed by post-fabrication testing and characterization in the university's high-frequency integrated circuits lab.</li></ul>
    </div>
  </section>

  <section class="cv__section">
    <h2>Publications and Presentations</h2>

    <h3>Peer-Reviewed Conference Papers</h3>
    <ul class="cv__pubs">
      <li>T. Shah*, <strong>N. Smilovich</strong>*, F. Amirkulova, S. Gerges, S. Tiomkin, "Acoustic Wave Manipulation Through Sparse Robotic Actuation," in <em>IEEE International Conference on Robotics and Automation (ICRA)</em>, 2025. <span class="cv__muted">(*Equal contribution.)</span></li>
      <li>S. Londhe, <strong>N. Smilovich</strong>, S. Avner, N. Bar-Helmer, S. Jameson, and E. Socher, "34–42 GHz CMOS Transceiver Frontend for Versatile Arrays," in <em>2020 15th European Microwave Integrated Circuits Conference (EuMIC)</em>, Utrecht, Netherlands, 2021, pp. 73–76.</li>
    </ul>

    <h3>Preprints</h3>
    <ul class="cv__pubs">
      <li><strong>N. Smilovich</strong>, D. Polani, S. Tiomkin, "Empowerment in Hybrid Dynamical Systems," <a href="https://arxiv.org/abs/2612.09137">arXiv:2612.09137</a>, 2026. Project page: <a href="https://empowerment-in-hybrid-dynamics.netlify.app">empowerment-in-hybrid-dynamics.netlify.app</a></li>
      <li><strong>N. Smilovich</strong>, D. Polani, S. Tiomkin, "Model-Based Reinforcement Learning Through Hybrid Transitions," <a href="https://arxiv.org/abs/2612.17195">arXiv:2612.17195</a>, 2026. Project page: <a href="https://mbrl-through-hybrid-transitions.netlify.app">mbrl-through-hybrid-transitions.netlify.app</a></li>
    </ul>

    <h3>Theses</h3>
    <ul class="cv__pubs">
      <li><strong>N. Smilovich</strong>, "Data-Driven Control of Acoustic Waves Using Movable and Flexible Scatterers," MSc thesis, San José State Univ., San José, CA, 2024.</li>
      <li><strong>N. Smilovich</strong>, "Ka-Band Power Amplifier and Digitally Controlled Attenuator in CMOS 130nm," MSc thesis, School of Electr. Eng., Tel Aviv Univ., Tel Aviv, Israel, 2020.</li>
    </ul>

    <h3>Presentations</h3>
    <ul class="cv__pubs">
      <li>T. Shah*, <strong>N. Smilovich</strong>*, F. Amirkulova, S. Gerges, S. Tiomkin, "Acoustic Wave Manipulation Through Sparse Robotic Actuation," presentation and poster, IEEE International Conference on Robotics and Automation (ICRA), Atlanta, GA, 2025.</li>
      <li>T. Shah*, <strong>N. Smilovich</strong>*, F. Amirkulova, S. Gerges, S. Tiomkin, "Acoustic Wave Manipulation Through Sparse Robotic Actuation," poster presented at Research Showcase during Board meeting at the CS Department, Texas Tech University, Oct 2024, based on the corresponding paper.</li>
    </ul>
  </section>

  <section class="cv__section">
    <h2>Awards</h2>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Outstanding Thesis Award</span><span class="cv__date">2025</span></div>
      <div class="cv__sub">University-wide, San José State University</div>
    </div>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Graduate Teaching Assistant of the Year</span><span class="cv__date">2025</span></div>
      <div class="cv__sub">Department of Computer Science, Texas Tech University</div>
    </div>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Research, Scholarship, and Creative Activity (RSCA) Fellowship</span><span class="cv__date">2024</span></div>
      <div class="cv__sub">San José State University</div>
    </div>
  </section>

  <section class="cv__section">
    <h2>Industry Experience</h2>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Media Architecture Systems Engineering Intern</span><span class="cv__date">2023</span></div>
      <div class="cv__sub">Micron Technology · San José, CA</div>
      <ul><li>Developed system architecture validation tools for NAND flash memory command sequences, improving reliability and testing efficiency.</li></ul>
    </div>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">System Integration Engineer – 5G Modem</span><span class="cv__date">2020 – 2021</span></div>
      <div class="cv__sub">Qualcomm · Israel</div>
      <ul><li>Contributed to system integration and validation efforts for 5G modem development, focusing on performance optimization and cross-functional feature implementation.</li></ul>
    </div>
  </section>

  <section class="cv__section">
    <h2>Teaching Experience</h2>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Graduate Teaching Assistant</span><span class="cv__date">Fall 2025, Spring 2026, Fall 2026</span></div>
      <div class="cv__sub">Department of Computer Science, Texas Tech University · Lubbock, TX</div>
      <ul>
        <li><strong>Generative AI (CS 5331/4331), Fall 2025 and Fall 2026:</strong> Contributed directly to course content development by preparing a significant portion of lecture slides and designing a homework assignment; responsible for grading and providing detailed feedback.</li>
        <li><strong>Senior Capstone Course (CS 4366), Fall 2025 and Fall 2026:</strong> Managed course logistics and project execution, including check-in meetings between student groups and local partner company; oversaw all grading and milestone tracking.</li>
        <li><strong>Reinforcement Learning (CS 4391/5391), Spring 2026:</strong> Contributed to assignment design; responsible for grading, providing feedback, and answering student questions.</li>
      </ul>
    </div>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Instructional Student Assistant – Data Structures and Algorithms in C++</span><span class="cv__date">2023</span></div>
      <div class="cv__sub">College of Engineering, San José State University · San José, CA</div>
      <ul><li>Provided instructional support for the course by grading assignments, addressing student inquiries, and managing grade appeals.</li></ul>
    </div>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Lab Instructor – Analog Circuits Lab</span><span class="cv__date">2017 – 2020</span></div>
      <div class="cv__sub">Faculty of Engineering, Tel Aviv University · Israel</div>
      <ul><li>Provided instructional support by conducting tutorials, grading assignments, addressing student inquiries, and managing grade appeals.</li></ul>
    </div>
  </section>

  <section class="cv__section">
    <h2>Volunteer Experience</h2>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Research Mentor</span><span class="cv__date">2024</span></div>
      <div class="cv__sub">San José State University · San José, CA</div>
      <ul><li>Conducted instructional tutorials and participated in weekly mentoring sessions to guide high school and community college students on a project at the intersection of acoustics research and machine learning.</li></ul>
    </div>
  </section>

  <section class="cv__section">
    <h2>Open-Source Contributions</h2>

    <div class="cv__entry">
      <div class="cv__row"><span class="cv__title">Waves.jl</span><span class="cv__date">2024</span></div>
      <ul>
        <li>Enhanced the Waves.jl simulator and its deep learning model by extending configuration options, improving flexibility, and supporting more diverse use cases in wave physics simulations.</li>
        <li>Repository: <a href="https://github.com/gladisor/Waves.jl">github.com/gladisor/Waves.jl</a></li>
      </ul>
    </div>
  </section>

  <section class="cv__section">
    <h2>Technical Skills</h2>
    <dl class="cv__skills">
      <dt>Software &amp; HPC</dt>
      <dd>Python, JAX, Linux, Slurm, Git</dd>
      <dt>Robotics &amp; Simulation</dt>
      <dd>MuJoCo, MuJoCo MJX, Differentiable Physics, Model-Based RL, Model-Free RL, Hybrid Dynamics</dd>
    </dl>
  </section>

</div>
