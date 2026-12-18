/* ══════════════════════════════════════════════
   PROJECT DATA - shared by projects.html, project.html and experience.html

   To add a project:
   1. Add an entry to PROJECT_DATA (title, date, tags, body HTML; optional credits line).
   2. Add it to PROJECT_LIST below with its category, card image and one-line summary.
      The order of PROJECT_LIST is the order of the grid.
══════════════════════════════════════════════ */

const PROJECT_DATA = {
  eido: {
    title: 'EIDO: Counterweighted Monocycle',
    icon: 'icons/Monocycle.svg',
    date: 'Jan 2026 – Jul 2026',
    github: '',
    tags: ['MuJoCo', 'Python', 'Controls', 'SolidWorks'],
    body: `
      <div class="expand-section">
        <h4>Overview</h4>
        <p>EIDO (Equilibrium through Inertial Dynamic Offsets) is a single-wheeled robot I designed around one question. Every published monocycle balances and steers by moving a mass along an arc, whether that is a swinging pendulum, a precessing gyroscope, a spinning flywheel, or a set of articulated legs. Could a counterweight sliding in a straight line through the center of the wheel do the same job while leaving far more of the interior free?</p>
        <p>To find out, I built a MuJoCo simulation of the vehicle and controlled it with a cascaded PID controller running at a realistic 200 Hz. The short answer is yes, but not for the reason I originally proposed. The counterweight turned out to be an excellent steering actuator and a poor balancing one. Above roughly 1.2 m/s the wheel holds itself upright the same way a rolling coin does, and the counterweight steers it with almost perfectly linear authority.</p>
      </div>
      <figure class="expand-figure full-width eido-hero">
        <img src="projects/eido_hero.webp" alt="EIDO1B final assembly render">
        <figcaption>EIDO1B, the final design</figcaption>
      </figure>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Mechanical Design</h4>
        <div class="expand-media-row media-wide">
          <div>
            <p>The wheel is an outer ring with a timing belt clamped around its inner perimeter. The chassis rides on that belt, driven by a single motor through a 5:1 reduction, while rollers keep it centered in the ring. The counterweight travels on a linear rail that runs straight through the center of the wheel, perpendicular to the direction of travel, so nothing inside the wheel sweeps out a lateral arc.</p>
            <p>This layout has two useful side effects. The chassis center of mass hangs 98 mm below the axle, which makes pitch a stable pendulum instead of an inverted one. And because the rail runs parallel to the chassis hinge, the counterweight passes through the center at any chassis angle. Steering and pitch are therefore decoupled, and each can be handled by its own control loop.</p>
          </div>
          <figure class="expand-figure">
            <img src="projects/eido_chassis_a.webp" alt="EIDO internal chassis render">
            <figcaption>Internal chassis, with its center of mass below the axle</figcaption>
          </figure>
        </div>
        <div class="expand-media-row">
          <figure class="expand-figure">
            <img src="projects/eido_exploded.webp" alt="Exploded view of the EIDO chassis">
            <figcaption>Exploded view of the chassis</figcaption>
          </figure>
          <figure class="expand-figure">
            <img src="projects/eido_front.webp" alt="Front view of the EIDO assembly">
            <figcaption>Full assembly, front view</figcaption>
          </figure>
        </div>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Design Evolution</h4>
        <p>My first design, EIDO1A, used a much bulkier rim and chassis. I cut it because of its mass and replaced it with EIDO1B, which has a slimmer rim and a lighter, more open chassis.</p>
        <div class="expand-media-row eido-compare">
          <figure class="expand-figure">
            <img src="projects/eido_proposal1.webp" alt="EIDO1A render">
            <figcaption>EIDO1A, cut due to mass</figcaption>
          </figure>
          <figure class="expand-figure">
            <img src="projects/eido_angle_a.webp" alt="EIDO1B final design render">
            <figcaption>EIDO1B, the final design</figcaption>
          </figure>
        </div>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Build Progress</h4>
        <p>I started printing EIDO1A early in the project, before its mass became a problem, and got as far as the complete rim with the belt track installed. The EIDO1B build is now underway, with the rim, chassis, drive motor, and belt track segments printed and laid out for assembly.</p>
        <div class="expand-media-row eido-build">
          <figure class="expand-figure">
            <img src="projects/eido_build_1a.webp" alt="Printed EIDO1A rim with the belt track installed">
            <figcaption>EIDO1A, printed early in the project</figcaption>
          </figure>
          <figure class="expand-figure">
            <img src="projects/eido_build_1b.webp" alt="EIDO1B rim, chassis, drive motor, and belt track segments">
            <figcaption>EIDO1B parts laid out for assembly</figcaption>
          </figure>
        </div>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Simulation &amp; Control</h4>
        <p>I modeled the vehicle in MuJoCo, using the SolidWorks CAD as visual meshes over a physics model of three rigid bodies and two joints. Two modeling choices ended up mattering more than anything else. The belt drive is represented as a geared hinge rather than a contact problem, because the rollers and belt teeth make the chassis-to-wheel connection behave exactly like one. The tire is modeled as a rounded torus rather than a flat cylinder. With a cylinder, steering authority came out about 40 times too small, and the wheel could sit still on its edge like a coin, which a real wheel cannot do.</p>
        <p>The controller consists of two independent cascades running at 200 Hz. It only uses information that a chassis-mounted IMU and a wheel encoder could provide, so in principle the same controller could run on the real hardware. For speed, a PI loop sets a pitch target and an inner PD loop drives the motor to reach it. For steering, a single proportional gain on heading error commands the counterweight, along with a small roll-rate damping term filtered at 2.5 Hz. I intentionally left out a roll-angle loop, for reasons covered below.</p>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Key Findings</h4>
        <figure class="expand-figure full-width eido-plot">
          <img src="projects/eido_studies.webp" alt="Design study plots: drive torque, passive stability, and steering map">
          <figcaption>Design studies: drive torque limit, passive roll stability, and the steering map</figcaption>
        </figure>
        <p class="expand-finding"><strong>The counterweight steers, but it can't balance.</strong> Moving a 0.80 kg mass 27 mm in a 4 kg vehicle shifts the overall center of mass by only 5.4 mm. That works out to about 1.4° of equivalent lean, which is nowhere near enough to catch a fall.</p>
        <p class="expand-finding"><strong>The wheel balances itself above a critical speed.</strong> With the counterweight locked in place, a 2° lean recovers at 1.2 m/s and above, but at 1.0 m/s and below the wheel falls no matter what the controller does. A physical build therefore has to be launched while already rolling.</p>
        <p class="expand-finding"><strong>Steering is almost perfectly linear.</strong> Yaw rate is proportional to counterweight offset over the full 54 mm stroke, reaching about 13°/s at 1.6 m/s. As a result, the heading controller needs only a single proportional gain.</p>
        <p class="expand-finding"><strong>Drive torque is limited by the chassis, not the motor.</strong> Past about 70% of the chassis pendulum's restoring torque, the chassis swings over the top instead of driving the wheel forward. A larger motor would not help, but a lower chassis center of mass would.</p>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Closed-Loop Results</h4>
        <div class="expand-table-wrap">
          <table class="expand-table">
            <thead>
              <tr><th>Scenario</th><th>Command</th><th>Heading error</th><th>Peak lean</th><th>Counterweight travel</th></tr>
            </thead>
            <tbody>
              <tr><td>S-turn</td><td>±30° heading, 1.6 m/s</td><td>0.62°</td><td>1.48°</td><td>25.0 mm</td></tr>
              <tr><td>Circle</td><td>5.7°/s ramp, 1.4 m/s</td><td>5.45°</td><td>1.09°</td><td>11.2 mm</td></tr>
              <tr><td>Disturbance</td><td>12 N side impulse, 1.6 m/s</td><td>0.04°</td><td>4.77°</td><td>24.2 mm</td></tr>
              <tr><td>Below critical speed</td><td>0.8 m/s launch</td><td colspan="3">Fell over at t = 1.68 s</td></tr>
            </tbody>
          </table>
        </div>
        <div class="expand-media-row eido-plots">
          <figure class="expand-figure">
            <img src="projects/eido_sturn.webp" alt="S-turn heading response plot">
            <figcaption>S-turn at 1.6 m/s. The straight ramps show the counterweight slewing at its steering limit.</figcaption>
          </figure>
          <figure class="expand-figure">
            <img src="projects/eido_disturb.webp" alt="Lateral impulse rejection heading plot">
            <figcaption>Recovery from a 12 N sideways shove, settling to 0.04° of heading error</figcaption>
          </figure>
        </div>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Lessons &amp; Next Steps</h4>
        <p>Three modeling bugs produced results that looked convincing but were completely wrong: a flat tire profile, a sign error in the launch spin, and a poorly chosen averaging window for one metric. I caught each of them by checking the simulation against something I could verify independently, such as hand calculations, no-slip rolling kinematics, and the full time traces. The biggest lesson for me was that three lines of arithmetic would have revealed the counterweight's limited balance authority before I spent any time tuning a balance controller.</p>
        <p>The next step is finishing the EIDO1B build and testing it with a rolling launch rather than a stationary start. After that, I plan to add realistic sensor noise to the simulation and run a sensitivity sweep on the estimated masses. A small reaction wheel used only at low speed could also give the design the low-speed balance it currently lacks.</p>
      </div>`
  },
  granular: {
    title: 'Granular Synthesizer',
    icon: 'icons/Nexus.svg',
    date: 'Jan 2025 – May 2025',
    github: 'https://github.com/PaulJablonski/Resume-Projects/tree/main/Granular%20Synthesizer',
    tags: ['C++', 'DSP', 'Real-Time'],
    body: `
      <div class="expand-section">
        <h4>Overview</h4>
        <p>A real-time granular synthesis VST3 plugin built with the JUCE C++ framework, fully compatible with DAWs like Ableton Live and FL Studio. The plugin deconstructs incoming audio into micro-sound grains and resynthesizes them into new textures by controlling grain size, timing, pitch, density, and randomness. It was originally scoped for FPGA deployment, then pivoted to software to prioritize flexibility and rapid iteration.</p>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Plugin Interface</h4>
        <figure class="expand-figure full-width">
          <img src="projects/granular_gui.png" alt="Granular synthesizer GUI">
          <figcaption>JUCE-based GUI with rotary sliders and tooltips for all parameters</figcaption>
        </figure>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>How It Works</h4>
        <div class="expand-media-row media-wide">
          <div>
            <p>Audio is continuously fed into a circular buffer, which is sliced into individual grains at configurable sizes and intervals. Each grain is independently pitch-shifted, time-stretched, and shaped with a Hann window envelope to eliminate clicks and discontinuities at grain boundaries.</p>
            <p>Grains are dynamically layered according to density and randomization parameters, producing textures ranging from shimmering pads to glitched artifacts. A dry/wet blend control mixes the resynthesized output back against the original signal, and all parameters are fully automatable within the DAW environment.</p>
          </div>
          <figure class="expand-figure">
            <img src="projects/granular_results.png" alt="Granular synthesizer DSP pipeline">
            <figcaption>Example usage with waveform previews</figcaption>
          </figure>
        </div>
      </div>`
  },
  security: {
    title: 'Android Embedded Security System',
    icon: 'icons/Security.svg',
    date: 'Aug 2024 – Dec 2024',
    github: 'https://github.com/PaulJablonski/Resume-Projects/tree/main/Android%20Embedded%20Security%20System',
    tags: ['Android', 'Java', 'DSP'],
    body: `
      <div class="expand-section">
        <h4>Overview</h4>
        <p>A data-conservative Android security system that eliminates storage waste by isolating and storing only human subjects rather than entire frames. People are detected via background subtraction against a calibration image, cropped to tight bounding boxes, and assigned unique identity labels through Euclidean color distance comparison, enabling cross-reference across footage with minimal storage overhead.</p>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Detection Examples</h4>
        <div class="expand-media-row">
          <figure class="expand-figure">
            <img src="projects/android_single.png" alt="Single person detection">
            <figcaption>Single subject detection: labeled, timestamped, with top six color composition displayed</figcaption>
          </figure>
          <figure class="expand-figure">
            <img src="projects/android_multiple.png" alt="Multiple object detection">
            <figcaption>Multi-subject detection with unique labels and color profiles assigned per person</figcaption>
          </figure>
        </div>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>DSP Pipeline</h4>
        <div class="expand-media-row">
          <div>
            <p>Live frames are bitmask-differenced against a calibration image to isolate foreground subjects. Canny edge detection outlines each subject, and a custom flood-fill algorithm groups edges by orientation. Groups are reduced to their average pixel position, then density-based clustering forms tight bounding box proposals around each person.</p>
            <p>Each proposal is analyzed with a k-means implementation to extract the six dominant colors from subjects. These color vectors are compared against stored entries via Euclidean distance to either assign an existing label or register a new identity.</p>
            <p>Fully manual implementations of flood-fill, DB-scan clustering, and k-means color analysis, with no external CV libraries beyond OpenCV for Canny.</p>
          </div>
          <figure class="expand-figure">
            <img src="projects/android_pipeline.png" alt="Security system pipeline diagram">
            <figcaption>Overall DSP and image processing pipeline</figcaption>
          </figure>
        </div>
      </div>`
  },
  cattoy: {
    title: 'Laser & Voice Assisted Cat Toy',
    icon: 'icons/Cat.svg',
    date: 'Aug 2024 – Dec 2024',
    github: 'https://github.com/PaulJablonski/Resume-Projects/tree/main/Laser%20%26%20Voice%20Assisted%20Cat%20Toy',
    tags: ['PCB', 'Arduino', 'CAD'],
    body: `
      <div class="expand-section">
        <h4>Overview</h4>
        <p>A mouse-shaped robotic cat toy built from scratch with a custom PCB, CAD-designed enclosure, and Arduino firmware. Beyond basic movement, the toy features a distance-measuring laser for collision avoidance, a vibration sensor that detects when the cat catches it, and a microphone-and-speaker system for voice command interaction, allowing the user to locate or activate the toy hands-free. Received an Honorable Mention award at UIUC, placing in the top 7 among nearly 50 groups.</p>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Design & Build</h4>
        <div class="expand-media-row">
          <figure class="expand-figure">
            <img src="projects/laser_concept.png" alt="Concept render of cat toy">
            <figcaption>Initial concept render showing disassembled front and back</figcaption>
          </figure>
          <figure class="expand-figure">
            <img src="projects/laser_cad.png" alt="Finalized CAD model">
            <figcaption>Finalized CAD model (my first ever CAD)</figcaption>
          </figure>
        </div>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Hardware Design</h4>
        <div class="expand-media-row media-wide">
          <div>
            <p>The toy is driven by two NEMA 17 stepper motors via A4988 drivers, with two SG90 servos handling the animated tail and treat-dispensing latch at the rear. An ATmega328p microcontroller serves as the central state machine, coordinating sensor inputs and motor outputs across four subsystems: sensors, microcontroller, motors and outputs, and power.</p>
            <p>Power is supplied by an 11.1V lithium-ion battery regulated down through three AZ1117 voltage regulators, with a CYT1091 button for clean power switching. Audio output is driven by a PAM8302 amplifier paired with a JSM 2.5mm speaker for voice feedback and sound effects.</p>
          </div>
          <figure class="expand-figure">
            <img src="projects/laser_pcb.png" alt="Main PCB design">
            <figcaption>Main PCB design and assembly</figcaption>
          </figure>
        </div>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Functionality Demos</h4>
        <div class="expand-media-row">
          <figure class="expand-figure">
            <img src="projects/laser_led.png" alt="Motor operations demo">
            <figcaption>Motor operation and laser-triggered directional changes (red LED for direction, green for motor steps)</figcaption>
          </figure>
          <figure class="expand-figure">
            <img src="projects/laser_treats.png" alt="Treat dispensing demo">
            <figcaption>Vibration detection and treat dispensing, triggered after three detected catches</figcaption>
          </figure>
        </div>
      </div>`
  },
  harmonics: {
    title: 'Music Sharing Platform',
    icon: 'icons/Harmonics.svg',
    date: 'Jan 2024 – May 2024',
    github: 'https://github.com/PaulJablonski/Resume-Projects/tree/main/Illini%20Harmonics',
    tags: ['React', 'Node.js', 'mySQL'],
    body: `
      <div class="expand-section">
        <h4>Overview</h4>
        <p>A GCP-hosted music sharing platform where users register accounts, log in, and create posts rating songs and artists from their listening history. Song, artist, and user data is sourced via the Spotify API and stored in a mySQL database on GCP, with a React and Node.js frontend serving pages for posts, artists, music, and friends.</p>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Stack & Architecture</h4>
        <div class="expand-media-row media-wide">
          <div>
            <p>The backend establishes a Node.js connection to the GCP mySQL database, populating the frontend with live data across all pages. SQL stored procedures handle login and signup validation against stored credentials, while triggers maintain data integrity across post insertions, deletions, and edits.</p>
            <p>Initial database population was automated via a Python script using the Spotify API, generating CSV files that seeded the mySQL tables with real song and artist data. The frontend is composed of TSX components styled with CSS, with each page (Posts, Artists, Music, and Friends) driven by parameterized SQL queries.</p>
          </div>
          <figure class="expand-figure">
            <img src="projects/harmonics_gcp.png" alt="GCP MySQL console">
            <figcaption>GCP sample queries</figcaption>
          </figure>
        </div>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Pages</h4>
        <div class="expand-media-row">
          <figure class="expand-figure">
            <img src="projects/harmonics_home.png" alt="Illini Harmonics home page">
            <figcaption>Home page of Illini Harmonics</figcaption>
          </figure>
          <figure class="expand-figure">
            <img src="projects/harmonics_posts.png" alt="Ratings and posts page">
            <figcaption>Posts page displaying user-submitted song ratings</figcaption>
          </figure>
        </div>
      </div>`
  },
  fpga: {
    title: 'FPGA Soccer Heads',
    icon: 'icons/FPGA.svg',
    date: 'Sep 2023 – Dec 2023',
    github: 'https://github.com/PaulJablonski/Resume-Projects/tree/main/FPGA%20Soccer%20Heads',
    tags: ['SystemVerilog', 'FPGA', 'VGA', 'UART'],
    body: `
      <div class="expand-section">
        <h4>Overview</h4>
        <p>A recreation of the classic flash game Soccer Heads, implemented in SystemVerilog and C on a Microblaze FPGA board. Two players compete in a timed 2D soccer match (one controlled via keyboard, one by an onboard AI) with real-time physics, sprite animation, scorekeeping, and full VGA/HDMI display output.</p>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Gameplay & Demo</h4>
        <div class="expand-media-row">
          <figure class="expand-figure">
            <img src="projects/fpga_home.png" alt="FPGA Soccer Heads main menu">
            <figcaption>Sprite-drawn main menu with background and button sprites</figcaption>
          </figure>
          <figure class="expand-figure">
            <img src="projects/fpga_game.png" alt="FPGA Soccer Heads gameplay">
            <figcaption>Live gameplay with player, goal, ball, and background sprites</figcaption>
          </figure>
        </div>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>System Architecture</h4>
        <div class="expand-media-row media-wide">
          <div>
            <p>A top-level SystemVerilog module ties together the VGA controller, color mapper, physics ball module, player and AI modules, FSM, scoreboard, hex display drivers, and Microblaze block design.</p>
            <p>SPI protocols connect peripheral devices via a MAX3421e interface, and ROM-based block memory IPs store sprite and palette data via generated COE files.</p>
          </div>
          <figure class="expand-figure">
            <img src="projects/fpga_block.png" alt="FPGA block diagram">
            <figcaption>Overall block diagram for project toplevel</figcaption>
          </figure>
        </div>
      </div>`
  },
  handwriting: {
    title: 'Handwritten Text Recognition',
    icon: 'icons/Handwriting.svg',
    date: 'Sep 2023 – Oct 2023',
    github: 'https://github.com/PaulJablonski/Resume-Projects/tree/main/Handwritten%20Text%20Recognition',
    tags: ['Python', 'CNN', 'Image Processing'],
    body: `
      <div class="expand-section">
        <h4>Overview</h4>
        <p>A handwritten character recognition app built with a linear SVM model trained on the EMNIST dataset. Input images are convolved with edge and line detection kernels before classification, achieving over 85% accuracy. A PyQt desktop UI allows users to draw characters directly on a canvas, which are preprocessed, convolved, and classified in real time.</p>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Model & Pipeline</h4>
        <p>Training data is passed through 2D convolution with identifying kernels that detect edges and lines within 28×28 input images. The resulting feature representations are used to fit a linear SVM, which is then exported and imported into the UI application. User-drawn input is preprocessed and recentered before being fed through the same convolution pipeline and classified by the model.</p>
      </div>
      <hr class="expand-divider">
      <div class="expand-section">
        <h4>Interface</h4>
        <figure class="expand-figure full-width">
          <img src="previews/handwriting.png" alt="Handwritten text recognition UI">
          <figcaption>PyQt UI: canvas input before and after character drawing and classification</figcaption>
        </figure>
      </div>`
  }
};

/* ── Work projects (from the old Experience carousel) ── */
function workBody(overview, img, alt, caption) {
  return `
    <div class="expand-section">
      <h4>Overview</h4>
      <p>${overview}</p>
    </div>
    <figure class="expand-figure full-width">
      <img src="${img}" alt="${alt}">
      <figcaption>${caption}</figcaption>
    </figure>`;
}

Object.assign(PROJECT_DATA, {
  aurorac4: {
    title: 'AuroraC4 Corneal OCT',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    github: '',
    tags: ['SolidWorks', 'Optomechanics', 'Enclosure Design'],
    body: `
    <div class="expand-section">
      <h4>Overview</h4>
      <p>AuroraC4 is Opticent\u2019s human corneal OCT imaging system. I designed its new sample arm, mounting frame, enclosure shell, and fixation light, shaping both its optomechanics and its form.</p>
    </div>
    <figure class="expand-figure full-width">
      <img src="experience/aurorac4-1b.webp" alt="AuroraC4 on its workstation">
      <figcaption>AuroraC4 on its height-adjustable workstation</figcaption>
    </figure>
    <hr class="expand-divider">
    <div class="expand-section">
      <h4>Sample Arm</h4>
      <div class="expand-media-row">
        <figure class="expand-figure">
          <img src="experience/aurorac4-front.webp" alt="Front view of the AuroraC4 sample arm">
          <figcaption>Front view</figcaption>
        </figure>
        <figure class="expand-figure">
          <img src="experience/aurorac4-sa-1.webp" alt="AuroraC4 sample arm, three-quarter view">
          <figcaption>Sample arm, three-quarter view</figcaption>
        </figure>
      </div>
      <figure class="expand-figure full-width">
        <img src="experience/aurorac4-sa-3.webp" alt="AuroraC4 sample arm side view">
        <figcaption>Side view</figcaption>
      </figure>
    </div>
    <hr class="expand-divider">
    <div class="expand-section">
      <h4>Workstation</h4>
      <div class="expand-media-row">
        <figure class="expand-figure">
          <img src="experience/aurorac4-2b.webp" alt="AuroraC4 workstation from the operator side">
          <figcaption>Operator side</figcaption>
        </figure>
        <figure class="expand-figure">
          <img src="experience/aurorac4-3.webp" alt="AuroraC4 workstation close-up">
          <figcaption>Close-up of the system on the table</figcaption>
        </figure>
      </div>
      <figure class="expand-figure full-width">
        <img src="experience/aurorac4-4.webp" alt="AuroraC4 workstation from the patient side">
        <figcaption>Patient side</figcaption>
      </figure>
    </div>`
  },
  aurorar4: {
    title: 'AuroraR4 Retinal OCT',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    github: '',
    tags: ['Wiring Harness', 'Documentation', 'Systems Engineering'],
    body: `
    <div class="expand-section">
      <h4>Overview</h4>
      <p>AuroraR4 is Opticent\u2019s retinal OCT imaging system. It shares the AuroraC4\u2019s workstation platform: a height-adjustable table beside a cabinet that houses the electronics.</p>
      <p>On this system I contributed to the wiring harness design and the overall system documentation.</p>
    </div>
    <figure class="expand-figure full-width">
      <img src="experience/aurorar4-1b.webp" alt="AuroraR4 on its workstation">
      <figcaption>AuroraR4 on its height-adjustable workstation</figcaption>
    </figure>
    <hr class="expand-divider">
    <div class="expand-section">
      <h4>Workstation</h4>
      <div class="expand-media-row">
        <figure class="expand-figure">
          <img src="experience/aurorar4-2b.webp" alt="AuroraR4 workstation from the patient side">
          <figcaption>Patient side</figcaption>
        </figure>
        <figure class="expand-figure">
          <img src="experience/aurorar4-4.webp" alt="AuroraR4 workstation from the operator side">
          <figcaption>Operator side</figcaption>
        </figure>
      </div>
      <figure class="expand-figure full-width">
        <img src="experience/aurorar4-3.webp" alt="AuroraR4 close-up">
        <figcaption>Close-up of the system on the table</figcaption>
      </figure>
    </div>`
  },
  aurorar5: {
    title: 'AuroraR5 Retinal OCT (Proposed)',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    github: '',
    tags: ['SolidWorks', 'System Layout', 'Footprint Reduction'],
    body: workBody(
      'A proposed redesign of our retinal OCT system, consolidated onto a single height-adjustable table to shrink its footprint and reduce shipping, travel, and overall costs.',
      'experience/opticent-b.webp', 'Proposed AuroraR5 retinal OCT render', 'Proposed AuroraR5 on a single height-adjustable table')
  },
  halom400: {
    title: 'HaloM400 Metrology System',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    github: '',
    tags: ['System Design', 'Power', 'Cooling', 'Enclosure Design'],
    body: `
    <div class="expand-section">
      <h4>Overview</h4>
      <p>HaloM400 is Opticent\u2019s newly developed metrology system. I led the overall system design outside the optics: power management, cooling, enclosure, and I/O.</p>
    </div>
    <figure class="expand-figure full-width">
      <img src="experience/halom400-shell-b.webp" alt="HaloM400 scan head and control unit">
      <figcaption>HaloM400 scan head and control unit</figcaption>
    </figure>
    <figure class="expand-figure full-width">
      <img src="experience/halom400-main.webp" alt="HaloM400 control unit">
      <figcaption>Control unit: power, cooling and I/O in one enclosure</figcaption>
    </figure>`
  },

  teensyxy2: {
    title: 'Teensy XY2 Digital Interface PCB',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    credits: 'Board design by me · Software by colleagues at Opticent',
    github: '',
    tags: ['PCB Design', 'Teensy 4.1', 'XY2', 'Embedded'],
    body: `
    <div class="expand-section">
      <h4>Overview</h4>
      <p>A custom PCB built around a Teensy 4.1 that handles XY2 digital communication. Until now that job ran through a National Instruments DAQ costing about $2,000. This board does it for the price of a simple PCB and a microcontroller module.</p>
      <p>The board carries the Teensy, its line drivers, a ribbon-cable header for the XY2 signals, a BNC connector, and breakouts for the Teensy's Ethernet, USB host and microSD. A future revision will replace the Teensy module with a bare microcontroller to bring the cost and size down further.</p>
      <p>I designed the board. The software that runs on it was written by colleagues at Opticent.</p>
    </div>
    <div class="expand-media-row">
      <figure class="expand-figure">
        <img src="experience/txy2-a.webp" alt="Isometric render of the O-TXY2-001 board">
        <figcaption>O-TXY2-001, isometric view</figcaption>
      </figure>
      <figure class="expand-figure">
        <img src="experience/txy2-b.webp" alt="Top-down render of the O-TXY2-001 board">
        <figcaption>Top view, with the Teensy 4.1 footprint on the right</figcaption>
      </figure>
    </div>`
  },
  opticentweb: {
    title: 'Opticent Website Redesign',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    github: '',
    tags: ['HTML', 'CSS', 'Web Design', 'Analytics'],
    body: `
    <div class="expand-section">
      <h4>Overview</h4>
      <p>I replaced Opticent\u2019s outdated Wix site with a custom-built static site, adding trackable metrics and much more control over how customers find and contact us.</p>
      <p>The redesign tells one story from the first screen down: what visible-light OCT is, the precision it reaches, the systems built on it for human eye research, small-animal research and industrial metrology, and the history behind it. Each product, like the AuroraR4, gets its own page.</p>
    </div>
    <figure class="expand-figure pp-video">
      <video src="experience/opticentweb-tour.mp4" poster="experience/opticentweb-poster.webp" autoplay muted loop playsinline controls preload="metadata"></video>
      <figcaption>A quick scroll through the new site</figcaption>
    </figure>
    <hr class="expand-divider">
    <div class="expand-section">
      <h4>Pages</h4>
      <div class="expand-media-row">
        <figure class="expand-figure">
          <img src="experience/opticentweb-hero.webp" alt="Opticent website home page hero">
          <figcaption>Home page hero</figcaption>
        </figure>
        <figure class="expand-figure">
          <img src="experience/opticentweb-about.webp" alt="About section and performance figures">
          <figcaption>About Opticent and market-leading precision</figcaption>
        </figure>
      </div>
      <div class="expand-media-row">
        <figure class="expand-figure">
          <img src="experience/opticentweb-lineup.webp" alt="Imaging systems lineup">
          <figcaption>Imaging systems for every application</figcaption>
        </figure>
        <figure class="expand-figure">
          <img src="experience/opticentweb-history.webp" alt="Technology history timeline and applications">
          <figcaption>Technology page: history and applications</figcaption>
        </figure>
      </div>
      <figure class="expand-figure pp-narrow">
        <img src="experience/opticentweb-r4.webp" alt="AuroraR4 product page">
        <figcaption>AuroraR4 product page</figcaption>
      </figure>
    </div>`
  },
  opticentlogos: {
    title: 'Product Logo Redesigns',
    icon: 'icons/Opticent.svg',
    date: 'Opticent · Systems Engineer',
    github: '',
    tags: ['Branding', 'Graphic Design'],
    body: `
    <div class="expand-section">
      <h4>Overview</h4>
      <p>As part of leading the company\u2019s rebrand, I redesigned the logos for Opticent\u2019s product line: the Aurora OCT systems and the Halo metrology systems. Each family shares one wordmark, with the model name set in a color that tells the lines apart.</p>
    </div>
    <div class="expand-section">
      <h4>The logos</h4>
      <div class="pp-logos">
        <figure class="pp-logo pp-logo-wide"><img src="experience/logo-aurorac4.webp" alt="AuroraC4 logo"></figure>
        <figure class="pp-logo pp-logo-wide"><img src="experience/logo-aurorar4.webp" alt="AuroraR4 logo"></figure>
        <figure class="pp-logo"><img src="experience/logo-halo375.webp" alt="Halo375 logo"></figure>
        <figure class="pp-logo"><img src="experience/logo-haloc375.webp" alt="HaloC375 logo"></figure>
        <figure class="pp-logo"><img src="experience/logo-halom400.webp" alt="HaloM400 logo"></figure>
      </div>
    </div>`
  },
  nuretina: {
    title: 'Closed-Loop Retinal Stimulation Platform',
    icon: 'icons/NU.svg',
    date: 'Northwestern University · Research Technologist II',
    github: '',
    tags: ['CAD', 'Zemax', 'Optomechanics'],
    body: workBody(
      'A DMD and tunable-lens optical setup that delivers fundus camera-verified patterned stimuli to the living mouse retina at 6.7 \u03bcm resolution. I modeled and rendered the setup to help visualize and document it.',
      'experience/northwestern-a.webp', 'Render of the closed-loop retinal stimulation platform', 'My render of the DMD and tunable-lens optical setup')
  }
});

/* ── Grid order, category (personal / school / work), card image, one-line summary ── */
const PROJECT_LIST = [
  { key: 'eido',          cat: 'school',   img: 'previews/eido.webp',
    summary: 'A single-wheeled robot that steers by sliding a counterweight straight through the center of the wheel.' },
  { key: 'aurorac4',      cat: 'work',     img: 'experience/aurorac4-1b.webp',
    summary: 'New sample arm, mounting frame, enclosure and fixation light for a human corneal OCT system.' },
  { key: 'aurorar4',      cat: 'work',     img: 'experience/aurorar4-1b.webp',
    summary: 'Opticent\u2019s retinal OCT system, where I worked on the wiring harness and system documentation.' },
  { key: 'halom400',      cat: 'work',     img: 'experience/halom400-shell-b.webp',
    summary: 'System design outside the optics for a new metrology system: power, cooling, enclosure and I/O.' },
  { key: 'nuretina',      cat: 'work',     img: 'experience/northwestern-a.webp',
    summary: 'A DMD and tunable-lens setup that delivers patterned stimuli to the living mouse retina.' },
  { key: 'aurorar5',      cat: 'work',     img: 'experience/opticent-b.webp',
    summary: 'Retinal OCT consolidated onto one height-adjustable table to cut footprint and shipping costs.' },
  { key: 'granular',      cat: 'school',   img: 'previews/granular.png',
    summary: 'A real-time granular synthesis VST3 plugin built in C++ with the JUCE framework.' },
  { key: 'security',      cat: 'school',   img: 'projects/android_single.png',
    summary: 'An Android security system that stores only the people in each frame, not the whole frame.' },
  { key: 'cattoy',        cat: 'school',   img: 'previews/cattoy-drawing.webp',
    summary: 'A mouse-shaped robotic cat toy with a custom PCB, laser ranging and voice commands.' },
  { key: 'teensyxy2',     cat: 'work',     img: 'experience/txy2-a.webp',
    summary: 'A Teensy-based PCB for XY2 digital communication that replaces a $2,000 NI DAQ.' },
  { key: 'opticentweb',   cat: 'work',     img: 'experience/opticentweb-hero.webp',
    summary: 'A from-scratch redesign of the company website, replacing an outdated Wix site.' },
  { key: 'harmonics',     cat: 'school',   img: 'projects/harmonics_home.png',
    summary: 'A GCP-hosted platform for rating and sharing songs, built on the Spotify API.' },
  { key: 'fpga',          cat: 'school',   img: 'projects/fpga_game.png',
    summary: 'Soccer Heads recreated in SystemVerilog and C on an FPGA, with an onboard AI opponent.' },
  { key: 'opticentlogos', cat: 'work',     img: 'experience/opticentlogos-card.webp',
    summary: 'New logos for the Aurora and Halo product lines, made while leading the company rebrand.' },
  { key: 'handwriting',   cat: 'personal', img: 'previews/handwriting.png',
    summary: 'A handwritten character recognizer using convolution features and a linear SVM.' }
];

const CATEGORY_LABELS = { personal: 'Personal', school: 'School', work: 'Work' };

const EXP_JOB_NAMES = { opticent: 'Opticent', northwestern: 'Northwestern' };

/* Which work projects each Experience entry links to */
const EXP_PROJECTS = {
  opticent:     ['aurorac4', 'aurorar4', 'aurorar5', 'halom400', 'teensyxy2', 'opticentweb', 'opticentlogos'],
  northwestern: ['nuretina']
};
