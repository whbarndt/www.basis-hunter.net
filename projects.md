---
layout: bands
title: Projects
description: Academic, professional, and personal projects, with papers, posters, and slides where I have them.
permalink: /projects/
---

If you have questions about any of these projects, feel free to reach out.

[Email me](mailto:whbarndt@protonmail.com) [LinkedIn](https://www.linkedin.com/in/whbarndt/)
{: .links}

On this page

1. [Graduate school projects](#graduate-school-projects)
2. [Personal projects](#personal-projects)
3. [Professional projects](#professional-projects)
4. [Physics degree projects](#physics-degree-projects)
5. [Computer science degree projects](#computer-science-degree-projects)

## Graduate School Projects

### Aletheia Force Portraits
Summer 2025 – present
{: .meta}

![A runner's force portrait: glowing loops on black, drawn over and over, stride after stride](/assets/img/work/force-portrait.jpg){: width="1160" height="725" loading="lazy"}
{: .figure .figure--dark}

My main project in the Richard Taylor Lab at the University of Oregon. A small sensor records the acceleration of the body in three directions while someone runs. Plotted against each other, the three directions trace a looping shape, the force portrait, and I study its fractal geometry. The picture is a real force portrait, seen from above; it is brighter where the path passes more often.

### Birdsong and TweetyBERT
Summer 2025
{: .meta}

For my summer rotation in the Gardner Lab at the University of Oregon, I worked with [TweetyBERT](https://github.com/georgevenven/tweety_bert), a model that learns the units of birdsong from recordings without being given labels.

I ran the lab's baseline canary recordings through the model for a Society for Neuroscience poster, and wrote scripts to process many birds at once and check the results by eye. With a labmate, I looked at how canary song varies over time. The checks mattered: they showed that short pauses were splitting single songs into pieces, which would have skewed the counts of which syllable follows which.

I then started adapting the method to zebra finches. I trained a song detector on labeled recordings from 36 birds and tried it on the lab's own recordings, where it worked decently but still missed some songs and marked some sounds that were not song. I also pretrained a test version of TweetyBERT and made UMAPs, two-dimensional maps of what the model had learned, trying several settings because the defaults were chosen for canaries. I compared them with the maps for canary song, which is much more complex.

## Personal Projects

### Vibe-jects
2026
{: .meta}

Side projects I made with Claude, an AI model. All of them are still in progress.

{% for project in site.data.vibejects %}- [{{ project.title }}]({{ project.url }}): {{ project.subtitle }}
{% endfor %}

### Personal Finance Analysis Dashboard
2024 – present
{: .meta}

My own code for analyzing my personal finances, with a dashboard to see the results. It is private.

### How Do Americans Use Their Time? A Systematic Investigation using the American Time Use Survey (ATUS)
Aug 2023 – present, on pause
{: .meta}

See my GitHub for the project's progress:

[See GitHub](https://github.com/whbarndt/atus-analysis)
{: .links}

## Professional Projects

### Snow Hydrology: The Study of Snow's Role in the Water Cycle
July 2023 – June 2026
{: .meta}

I worked as an Associate Mentor with the [Department of Energy, Atmospheric Radiation Measurement (ARM) Program](https://www.arm.gov), helping process and analyze data from the North Slope of Alaska research facility. You can find the instruments I helped mentor [here](https://www.arm.gov/connect-with-arm/organization/instrument-mentors/list).

The goals of this project were to understand the operational capacities of each instrument and analyze their use scientifically. My project advisors and I also wanted to create a schema combining the information from each instrument, to identify the different types of snow events that occur in the North Slope of Alaska environment and help study what a snow season looks like up in the North.

![Time series from nine snow sensors over eight days; most lines rise together, then level off](/assets/img/work/arm-snow-sensors.png){: width="1600" loading="lazy"}
{: .figure}

Snow sensors on the North Slope, 15 to 23 June 2026: the distance down to the snow, which grows as it melts. Plot: ARM Data Quality Office.

### Historical Remotely Sensed Snowpack Assessment of the Chena Basin in Alaska During the Snow Depletion Period
Summer 2021 – Fall 2022
{: .meta}

![The AMS 2023 poster](/assets/img/work/snow-poster.jpg){: width="1300" height="813" loading="lazy"}
{: .figure}

See the poster I presented at AMS 2023:

[Download poster (PDF)](/assets/new-poster_draft-ams2023_post_con_fixes.pdf)
{: .links}

## Physics Degree Projects

### Capstone Project: Investigating the Performance of a Semi-Professional Magnetometer for Space Weather Research: 13 Years of Measurements from a Backyard in Anchorage
Fall 2022 – Spring 2023
{: .meta}

![Bar chart from the paper comparing two magnetometers by year, with the sunspot number behind](/assets/img/work/magnetometer.jpg){: width="1100" height="733" loading="lazy"}
{: .figure}

See my paper published in the Journal of the Society of Amateur Radio Astronomers (Sept–Oct issue) and the slides from my physics capstone presentation below:

[See GitHub](https://github.com/whbarndt/samIII-magnetometer-data-analysis) [Download slides (PPTX)](/assets/Investigating_the_Performance_of_a_Semi-Professional_Magnetometer.pptx) [Download publication (PDF)](/assets/PHYS_F400_Capstone_Report_Reeve2.pdf)
{: .links}

### Jupyter Notebook of Symbolic Legendre Function (and Other Differential Equation Solutions) Generation
Fall 2022
{: .meta}

Created a Jupyter Notebook in Python to easily generate Legendre polynomials and other types of differential equation solutions (Bessel, Laguerre, and more) using SymPy.

[See GitHub](https://github.com/whbarndt/physics-classes-notebooks)
{: .links}

### Plasma Physics Lab, University of Alaska Anchorage
Fall 2019 – Fall 2022
{: .meta}

#### Studying the Properties of the Corona Discharge Phenomena under a Magnetic Field
Fall 2019 – Fall 2021
{: .meta}

![Diagram of the corona discharge setup from the project proposal](/assets/img/work/corona-setup.jpg){: width="925" height="678" loading="lazy"}
{: .figure}

As a part of the UAA Plasma Lab, I helped research the properties of the corona discharge under a magnetic field. I created simulations and models using the COMSOL software so that it would be possible to compare to our in-person corona discharge setup. I was awarded the 2020 Alaska Space Grant Apprenticeship (ASGA) to work on this project.

[Download ASGA project proposal (PDF)](/assets/ASGA-WHB.pdf)
{: .links}

#### Other Smaller Projects
Fall 2021 – Fall 2022
{: .meta}

In the latter part of my time at the Plasma Physics Lab, I worked further on COMSOL models, however, started pursuing other model creations in VSim to expand research on the plasma discharge conditions and started assisting in the Multi-Pole Plasma Trap project in the lab.

### 1D Alfvén Wave Magnetohydrodynamic Simulation
Spring 2021
{: .meta}

Created a 1-D plasma Alfvén wave simulation in Python to gain a better understanding of the physical and mathematical principles that govern magnetohydrodynamic (MHD) systems, as well as understanding how to work with programming partial differential equations in systems.

[See GitHub](https://github.com/whbarndt/MHD-Alfven-Wave-1D-Sim)
{: .links}

### Analysis of Simulated IceTop Detector Data to Study the Behavior of Snow Attenuation on Cosmic Ray Signals in the Detector
Fall 2018 – Spring 2019
{: .meta}

Undergraduate research with Dr. Katherine Rawlins at the University of Alaska Anchorage, analyzing simulated IceTop data to understand how snow cover attenuates cosmic-ray signals in the detector.

## Computer Science Degree Projects

Computer science degree related projects as a reference for experience.

### Capstone Project: Deep Learning for Forest Fire Detection
Spring 2023
{: .meta}

![The web app: an uploaded photo of snowy forest, labelled Image has Fire](/assets/img/work/fire-detector.jpg){: width="1026" height="1050" loading="lazy"}
{: .figure}

Created a web app that allows for upload and test of images on if there is a fire in an image and where the fire is, using a variety of deep learning architectures and the TensorFlow library.

Download the computer science capstone project presentation and the paper (before publication edits) below:

[See GitHub](https://github.com/akdasUAF/ForestFireDetection) [Download slides (PPTX)](/assets/Forest_Fire_Detection_through_Deep_Learning_Formal_Presentation.pptx) [Download paper (PDF, pre-publication)](/assets/Forest_Fire_Detection_using_Deep_Learning.pdf)
{: .links}

### Matplotlib Wrapper Library: Wrapplotlib
Fall 2022
{: .meta}

Started a wrapper library for Python's Matplotlib library to simplify usability with it and be able to use default parameters.

[See GitHub](https://github.com/whbarndt/wrapplotlib)
{: .links}

### Created a Simple Unix Shell
Spring 2022
{: .meta}

Created a simple custom Unix shell with basic Bash command compatibilities and a few custom commands.

[See GitHub](https://github.com/whbarndt/hesh)
{: .links}

### Parallelized OpenGL Particle System Simulation
Fall 2021
{: .meta}

Took the original OpenGL particle system project and parallelized the particle physics using CUDA and OpenMP.

[See fork on GitHub](https://github.com/whbarndt/ParticleSystemDemoOpenGL/tree/parallelization-cuda-openmp)
{: .links}

### MacGyvered a Roomba to Scream when it Ran Into Walls...
Fall 2021
{: .meta}

Learned how to interface with a Roomba and programmed it to "scream" whenever it ran into the wall with its bumper sensor. Really funny, read my Medium article about it...

[Read the Medium post](https://medium.com/@whbarndt/silence-of-the-roombas-f13be61aa797)
{: .links}

### Tic-Tac-Toe GOFAI GUI Game
Spring 2021
{: .meta}

Created a Tic Tac Toe game in C++ using the Raylib library. You play against an A.I. that uses either a Minimax or a Monte Carlo Tree Search (MCTS) algorithm. You can also watch two A.I.'s play one another.

[See GitHub](https://github.com/whbarndt/TicTacToeRaylib)
{: .links}

### Web-Based Blackjack Game
Spring 2021
{: .meta}

Created a simple static website with simple graphics to play Blackjack, made with HTML/CSS and JavaScript.

[See GitHub](https://github.com/whbarndt/web-based-blackjack)
{: .links}

### OpenGL Particle System Simulation
Fall 2020
{: .meta}

Created a Modern OpenGL particle system in C++ to learn more about the computer graphics pipeline.

[See GitHub](https://github.com/whbarndt/ParticleSystemDemoOpenGL)
{: .links}
