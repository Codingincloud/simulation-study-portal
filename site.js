/* ch1.js */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS[1] = {
learn: `
<h2>1.1 Introduction to Simulation</h2>
<p><strong>Simulation</strong> is the imitation of the operation of a real-world process or system over time. It involves designing a model of a real system and conducting experiments with this model to understand its behavior or evaluate strategies for its operation.</p>
<div class="concept-box">
<h4>Key Formula</h4>
<p><strong>Simulation = Model + Experimentation</strong></p>
<p>The process of creating a model for simulation is known as <em>modeling</em>.</p>
</div>
<p><strong>Purpose of Simulation:</strong></p>
<ul>
<li>To reduce failure and meet specifications</li>
<li>To prevent under and over-utilization of resources</li>
<li>To eliminate unforeseen bottlenecks</li>
<li>To optimize system performance</li>
</ul>
<p><strong>History of Simulation:</strong></p>
<ul>
<li><strong>1940s:</strong> Monte Carlo method developed by John Von Neumann (Manhattan Project — neutron scattering)</li>
<li><strong>1960s:</strong> First special-purpose languages (SIMSCRIPT by Harry Markowitz at RAND Corporation)</li>
<li><strong>1970s:</strong> Mathematical foundations of simulation research initiated</li>
<li><strong>1980s:</strong> PC-based simulation software, GUI, and object-oriented programming</li>
<li><strong>1990s:</strong> Web-based simulation, simulation-based optimization, Markov chain methods</li>
</ul>

<h3>Difference between Modeling & Simulation</h3>
<table class="comparison-table">
<tr><th>Modeling</th><th>Simulation</th></tr>
<tr><td>A model is a physical or digital product that represents a system of interest</td><td>A simulation is the process of using a model to study the behavior and performance of a system</td></tr>
<tr><td>A model is similar but simpler than the original system</td><td>Simulation can study existing or proposed characteristics</td></tr>
<tr><td>A good model is a trade-off between realism and simplicity</td><td>Purpose is to study characteristics by manipulating variables</td></tr>
<tr><td>Can be physical (boat model) or conceptual (mathematical model)</td><td>Simulating is the act of using a model for simulation</td></tr>
<tr><td>Modeling is the act of building models</td><td>Results help in decision making</td></tr>
</table>

<h2>1.2 The System</h2>
<p>The term <strong>system</strong> is derived from Greek word <em>"systema"</em> which means an organized relationship of functional units or components. The interaction and interdependence among the objects to fulfill a particular objective is called a system.</p>
<p><strong>Examples:</strong> Transportation System, Telephone System, Production System, Accounting System, Banking System</p>
<div class="concept-box">
<h4>System Concepts</h4>
<p><strong>System Boundary:</strong> Everything within the system is <em>endogenous</em>; everything outside is <em>exogenous</em>.</p>
<p><strong>System Environment:</strong> The external conditions that affect the system.</p>
</div>

<h3>Components of a System</h3>
<table class="comparison-table">
<tr><th>Component</th><th>Definition</th><th>Example (Banking System)</th></tr>
<tr><td><strong>Entity</strong></td><td>An object of interest in the system</td><td>Client, Bank Teller, ATM, Account</td></tr>
<tr><td><strong>Attribute</strong></td><td>A property of an entity</td><td>Name, Account Number, Balance, Teller ID</td></tr>
<tr><td><strong>Activity</strong></td><td>A process causing changes in a system</td><td>Opening account, Depositing amount, Processing loan</td></tr>
<tr><td><strong>State</strong></td><td>Collection of variables necessary to describe the system at any time</td><td>Number of customers waiting, Number of busy tellers</td></tr>
<tr><td><strong>Event</strong></td><td>An instantaneous occurrence that changes the state</td><td>Arrival of customer, Completion of service</td></tr>
</table>

<h3>Types of Events</h3>
<ul>
<li><strong>Endogenous Events:</strong> Events occurring within the system (e.g., completion of service)</li>
<li><strong>Exogenous Events:</strong> Events occurring in the environment that affect the system (e.g., arrival of customer)</li>
</ul>

<div class="example-box">
<h4>Example: Banking System</h4>
<p><strong>Entities:</strong> Client, Bank Teller, ATM, Account</p>
<p><strong>Attributes:</strong> Name, Transaction History, Account Number, Balance, Teller ID, Service Time</p>
<p><strong>Activities:</strong> Opening account, Depositing, Transfer, Processing loan</p>
<p><strong>Events:</strong> Customer arrival (exogenous), Service completion (endogenous)</p>
<p><strong>State Variables:</strong> Number of registered clients, Customers waiting in line, Busy tellers</p>
</div>

<h3>Types of Systems</h3>
<ul>
<li><strong>Endogenous System:</strong> Activities and events occurring within a system (e.g., withdrawing cash)</li>
<li><strong>Exogenous System:</strong> Activities and events in the environment that affect the system (e.g., arrival of customer, strike)</li>
<li><strong>Closed System:</strong> No exogenous activity/events (e.g., water in an insulated flask)</li>
<li><strong>Open System:</strong> Has exogenous activities/events (e.g., bank system)</li>
</ul>

<h2>1.3 Continuous vs Discrete Systems</h2>
<table class="comparison-table">
<tr><th>Feature</th><th>Continuous System</th><th>Discrete System</th></tr>
<tr><td><strong>State changes</strong></td><td>Predominantly smooth/continuous</td><td>Predominantly discontinuous (at discrete points)</td></tr>
<tr><td><strong>Mathematical model</strong></td><td>Differential equations</td><td>Event-driven logic</td></tr>
<tr><td><strong>Example</strong></td><td>Head of water behind a dam, aircraft movement</td><td>Customer arriving at bank, inventory changes</td></tr>
<tr><td><strong>Simulation clock</strong></td><td>Advances continuously</td><td>Advances in steps/events</td></tr>
<tr><td><strong>Simulation language</strong></td><td>CSSL, MATLAB/Simulink</td><td>GPSS, SIMSCRIPT, Arena</td></tr>
</table>

<h2>1.4 Deterministic vs Stochastic Systems</h2>
<table class="comparison-table">
<tr><th>Feature</th><th>Deterministic System</th><th>Stochastic System</th></tr>
<tr><td><strong>Random elements</strong></td><td>No random elements, no uncertainty</td><td>One or more random elements</td></tr>
<tr><td><strong>Output</strong></td><td>Single & predictable output for given inputs</td><td>Range of possible outcomes, different each run</td></tr>
<tr><td><strong>Example</strong></td><td>P(t) = P₀eʳᵗ (Population growth), F = ma (Newton's law)</td><td>Stock market model (depends on investor behavior, economic indicators)</td></tr>
</table>

<h2>1.5 Real-Time Simulation</h2>
<p>Real-time simulation means the model runs at the <strong>same speed</strong> as the actual system. The simulation clock advances in real-world time.</p>
<div class="concept-box tip">
<h4>Applications</h4>
<p>Flight simulators, military training, vehicle testing, hardware-in-the-loop simulations, medical procedure training.</p>
</div>

<h2>1.6 When to Use Simulation</h2>
<h3>When Simulation IS Appropriate:</h3>
<ol>
<li>To address dynamic processes</li>
<li>To analyze the effect of alterations on model behavior</li>
<li>To determine the most important variables by changing inputs and observing outputs</li>
<li>To verify the analytical solution</li>
<li>To experiment new designs before actual implementation</li>
</ol>
<h3>When Simulation is NOT Appropriate:</h3>
<ol>
<li>When the problem can be solved by common sense</li>
<li>If the problem can be solved analytically</li>
<li>Easier to perform direct implementation</li>
<li>Cost exceeds the savings</li>
<li>Resources and time are not available</li>
<li>No data is available</li>
</ol>

<h2>1.7 Types of Simulation Models</h2>
<table class="comparison-table">
<tr><th>Classification Basis</th><th>Types</th></tr>
<tr><td>Nature of output</td><td>Deterministic / Stochastic</td></tr>
<tr><td>Time change</td><td>Continuous / Discrete</td></tr>
<tr><td>Time dependency</td><td>Static / Dynamic</td></tr>
<tr><td>Scale</td><td>Physical / Mathematical</td></tr>
<tr><td>Methodology</td><td>Monte Carlo / Discrete Event / Continuous</td></tr>
</table>

<h3>Model Classification Tree</h3>
<p><strong>Model → Physical | Mathematical</strong></p>
<p><strong>Physical:</strong> Scale-Up (for tiny particles like molecules), Scale-Down (for large systems like bridges), Full-Scale (actual size, e.g., crash testing)</p>
<p><strong>Mathematical → Static | Dynamic</strong></p>
<p><strong>Static:</strong> Snapshot at a particular moment (e.g., supply-demand models)</p>
<p><strong>Dynamic:</strong> Evolves over time, represented by differential equations (e.g., population growth)</p>
<p><strong>Mathematical → Analytical | Numerical</strong></p>
<p><strong>Analytical:</strong> Exact mathematical expressions (may be difficult for complex systems)</p>
<p><strong>Numerical:</strong> Computational methods to approximate solutions (System Simulation)</p>

<h2>1.8 Steps in Simulation Study</h2>
<div class="concept-box important">
<h4>12 Steps in Simulation Study (Very Important for Exams)</h4>
<p>This topic is asked in almost every exam paper!</p>
</div>
<ol>
<li><strong>Problem Formulation:</strong> Clearly state the problem</li>
<li><strong>Setting Objectives & Overall Plan:</strong> How to approach the problem</li>
<li><strong>Model Conceptualization:</strong> Establish a reasonable model</li>
<li><strong>Data Collection:</strong> Collect necessary data (arrival process, service discipline, service rate)</li>
<li><strong>Model Translation:</strong> Convert the model into a programming language</li>
<li><strong>Verification:</strong> Verify whether the model works properly or not</li>
<li><strong>Validation:</strong> Check if the system accurately represents the real system</li>
<li><strong>Experimental Design:</strong> How many runs, how long, what kind of inputs</li>
<li><strong>Production Run & Analysis:</strong> Actual running of the simulation model, collect & analyze output</li>
<li><strong>More Runs:</strong> Repeat the experiment if necessary</li>
<li><strong>Documentation & Reporting:</strong> Document the results & report to stakeholders</li>
<li><strong>Implementation:</strong> Implement the actual model</li>
</ol>

<h3>Flowchart of the simulation study</h3>

<p>The twelve steps in one picture — draw this in the answer, then label the two loops. The <em>verification and validation</em> loop is what makes it a simulation study and not a straight line, and the <em>more runs</em> loop is what turns one experiment into a statistically usable result.</p>

<figure class="figure-wrap">

<svg class="figure" viewBox="0 0 640 934" role="img" aria-label="Flowchart of the twelve steps of a simulation study, with verification and validation loops back to the model">

<defs><marker id="fx" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="flow-arrow-head"/></marker></defs>

<rect class="flow-box flow-box phase1" x="92" y="22" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="50.0">1  Problem formulation</text>

<path class="flow-arrow" d="M320.0,68 V91" marker-end="url(#fx)"/>

<rect class="flow-box flow-box phase1" x="92" y="94" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="122.0">2  Setting objectives & overall plan</text>

<path class="flow-arrow" d="M320.0,140 V163" marker-end="url(#fx)"/>

<rect class="flow-box flow-box phase1" x="92" y="166" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="194.0">3  Model conceptualization</text>

<path class="flow-arrow" d="M320.0,212 V235" marker-end="url(#fx)"/>

<rect class="flow-box flow-box phase1" x="92" y="238" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="266.0">4  Data collection</text>

<path class="flow-arrow" d="M320.0,284 V307" marker-end="url(#fx)"/>

<rect class="flow-box flow-box phase1" x="92" y="310" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="338.0">5  Model translation</text>

<path class="flow-arrow" d="M320.0,356 V379" marker-end="url(#fx)"/>

<rect class="flow-box flow-box phase2" x="92" y="382" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="410.0">6  Verification (does it work?)</text>

<path class="flow-arrow" d="M320.0,428 V451" marker-end="url(#fx)"/>

<rect class="flow-box flow-box phase2" x="92" y="454" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="482.0">7  Validation (is it the right model?)</text>

<path class="flow-arrow" d="M320.0,500 V523" marker-end="url(#fx)"/>

<rect class="flow-box flow-box phase2" x="92" y="526" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="554.0">8  Experimental design</text>

<path class="flow-arrow" d="M320.0,572 V595" marker-end="url(#fx)"/>

<rect class="flow-box flow-box phase3" x="92" y="598" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="626.0">9  Production run & analysis</text>

<path class="flow-arrow" d="M320.0,644 V667" marker-end="url(#fx)"/>

<rect class="flow-box flow-box phase3" x="92" y="670" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="698.0">10  More runs needed?</text>

<path class="flow-arrow" d="M320.0,716 V739" marker-end="url(#fx)"/>

<rect class="flow-box flow-box phase4" x="92" y="742" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="770.0">11  Documentation & reporting</text>

<path class="flow-arrow" d="M320.0,788 V811" marker-end="url(#fx)"/>

<rect class="flow-box flow-box phase4" x="92" y="814" width="456" height="46" rx="10"/>

<text class="flow-text" x="320.0" y="842.0">12  Implementation</text>

<path class="flow-loop" d="M92,405.0 H52 V189.0 H89" marker-end="url(#fx)"/>

<text class="flow-label" x="60" y="280.0" transform="rotate(-90 60 280.0)" text-anchor="middle">revise the model</text>

<path class="flow-loop" d="M548,693.0 H604 V549.0 H551" marker-end="url(#fx)"/>

<text class="flow-label" x="596" y="604.0" transform="rotate(90 596 604.0)" text-anchor="middle">re-run with new seeds</text>

</svg>

<figcaption>Fig 1.1 — Steps in a simulation study. Colour marks the four phases of §1.9: problem definition (steps 1–3), translation and data (4–5), verification, validation and design (6–8), analysis to implementation (9–12). <button class="page-chip" type="button" data-page="n1p13">n1 p13</button></figcaption>

</figure>



<h2>1.9 Phases of Simulation Study</h2>
<table class="comparison-table">
<tr><th>Phase</th><th>Name</th><th>Steps Involved</th></tr>
<tr><td><strong>Phase 1</strong></td><td>Problem Definition & Conceptual Modeling</td><td>Steps 1, 2, 3</td></tr>
<tr><td><strong>Phase 2</strong></td><td>Model Translation & Data Collection</td><td>Steps 4, 5</td></tr>
<tr><td><strong>Phase 3</strong></td><td>Verification, Validation & Experimental Design</td><td>Steps 6, 7, 8</td></tr>
<tr><td><strong>Phase 4</strong></td><td>Analysis & Interpretation</td><td>Steps 9, 10, 11, 12</td></tr>
</table>

<h2>1.10 Advantages of Simulation</h2>
<ol>
<li>Useful for <strong>sensitivity analysis</strong> of complex systems</li>
<li>Suitable for analyzing complex real-life problems that cannot be solved using quantitative methods</li>
<li>If remaining tools cannot be used, simulation can be the option</li>
<li>Can be used as a tool for <strong>testing and trying new policies</strong> & decision rules for operating the system</li>
</ol>

<h2>1.11 Limitations of Simulation</h2>
<ol>
<li>Building a model requires <strong>art that is learned through experience</strong></li>
<li>In some cases, results may be <strong>complex to interpret</strong></li>
<li>It may be <strong>time consuming and expensive</strong></li>
</ol>

<h2>1.12 Areas of Application</h2>
<table class="comparison-table">
<tr><th>Area</th><th>Applications</th></tr>
<tr><td><strong>Manufacturing</strong></td><td>Process optimization, design testing, employee training</td></tr>
<tr><td><strong>Healthcare</strong></td><td>Medical procedure training, patient flow management, system design</td></tr>
<tr><td><strong>Transportation</strong></td><td>Traffic management, vehicle design, route optimization</td></tr>
<tr><td><strong>Finance</strong></td><td>Market value prediction, risk analysis, portfolio management</td></tr>
<tr><td><strong>Military</strong></td><td>Combat training, mission planning, strategies development</td></tr>
</table>
`,

quiz: [
  {q:"What is simulation?", options:["Building a physical prototype","Imitation of a real-world process or system over time","Writing computer programs","Collecting data from experiments"], answer:1, explanation:"Simulation is the imitation of the operation of a real-world process or system over time using models."},
  {q:"The term 'system' is derived from which language?", options:["Latin","French","Greek","Sanskrit"], answer:2, explanation:"The term system is derived from the Greek word 'systema' meaning an organized relationship of functional units."},
  {q:"Which of the following is an endogenous event in a banking system?", options:["Arrival of a customer","Power outage","Completion of service for a customer","Government policy change"], answer:2, explanation:"Endogenous events occur within the system. Completion of service is internal to the banking system."},
  {q:"A system with no exogenous activity or events is called?", options:["Open system","Discrete system","Closed system","Stochastic system"], answer:2, explanation:"A closed system has no exogenous activity or events. Example: water in an insulated flask."},
  {q:"Which is an example of a continuous system?", options:["Customer arriving at bank","Head of water behind a dam","Traffic light changes","Inventory system"], answer:1, explanation:"The head of water behind a dam changes smoothly and continuously over time."},
  {q:"A deterministic model produces:", options:["Different output each run","Random output","Same output for given inputs every time","No output"], answer:2, explanation:"Deterministic models have no random elements — they produce the same, predictable output for given inputs."},
  {q:"How many steps are there in a simulation study?", options:["8","10","12","15"], answer:2, explanation:"There are 12 steps: Problem Formulation → Setting Objectives → Model Conceptualization → Data Collection → Model Translation → Verification → Validation → Experimental Design → Production Runs → More Runs → Documentation → Implementation."},
  {q:"Phase 3 of simulation study involves which steps?", options:["Steps 1, 2, 3","Steps 4, 5","Steps 6, 7, 8","Steps 9, 10, 11, 12"], answer:2, explanation:"Phase 3 (Verification, Validation & Experimental Design) involves steps 6, 7, and 8."},
  {q:"Real-time simulation means the model runs at:", options:["Faster than actual system","Slower than actual system","Same speed as actual system","Variable speed"], answer:2, explanation:"Real-time simulation runs at the same speed as the actual system. The simulation clock advances in real-world time."},
  {q:"Which is NOT a limitation of simulation?", options:["Time consuming and expensive","Results may be complex to interpret","Can test new policies without disrupting real system","Requires art learned through experience"], answer:2, explanation:"Testing new policies without disrupting the real system is an ADVANTAGE of simulation, not a limitation."}
],

past: [
  {year:"2025 M", marks:"4", repeats:4, q:"Explain the steps in a simulation study with a flowchart.", occ:[{year:"2019 F", marks:"5", q:"Explain the phases and steps in simulation study"}, {year:"2019 F", marks:"5", q:"Explain the phases and steps in simulation study."}],
   variants:[{year:"2019 F", marks:"5", q:"Explain the phases and steps in simulation study.", answer:`<h4>Answer</h4>
<p><strong>12 Steps in Simulation Study:</strong></p>
<ol>
<li><strong>Problem Formulation:</strong> Clearly state the problem to be solved</li>
<li><strong>Setting Objectives & Plan:</strong> Define how to approach the problem</li>
<li><strong>Model Conceptualization:</strong> Establish a reasonable abstract model</li>
<li><strong>Data Collection:</strong> Collect necessary data (arrival rates, service times, etc.)</li>
<li><strong>Model Translation:</strong> Convert model into programming language (GPSS, SIMSCRIPT)</li>
<li><strong>Verification:</strong> Verify the model works properly (correct I/P → correct O/P)</li>
<li><strong>Validation:</strong> Check if model accurately represents the real system</li>
<li><strong>Experimental Design:</strong> Decide number of runs, duration, input types</li>
<li><strong>Production Run & Analysis:</strong> Run simulation and analyze output</li>
<li><strong>More Runs:</strong> Repeat if necessary for accuracy</li>
<li><strong>Documentation & Reporting:</strong> Document results for stakeholders</li>
<li><strong>Implementation:</strong> Implement the actual model decisions</li>
</ol>
<p><strong>4 Phases:</strong></p>
<table><tr><th>Phase</th><th>Name</th><th>Steps</th></tr>
<tr><td>Phase 1</td><td>Problem Definition & Conceptual Modeling</td><td>Steps 1, 2, 3</td></tr>
<tr><td>Phase 2</td><td>Model Translation & Data Collection</td><td>Steps 4, 5</td></tr>
<tr><td>Phase 3</td><td>Verification, Validation & Experimental Design</td><td>Steps 6, 7, 8</td></tr>
<tr><td>Phase 4</td><td>Analysis & Interpretation</td><td>Steps 9, 10, 11, 12</td></tr></table>`}],
   answer:`<h4>Answer</h4>
<p><strong>The 12 steps of a simulation study</strong> — the figure in the notes draws them as one flowchart. Draw it as the answer, then write the twelve labels and the four phase bands on it:</p>
<figure class="figure-wrap">
<svg class="figure" viewBox="0 0 640 934" role="img" aria-label="Flowchart of the twelve steps of a simulation study, with verification and validation loops back to the model and a more-runs loop back to the experimental design">
<defs><marker id="fx1b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="flow-arrow-head"/></marker></defs>
<rect class="flow-box phase1" x="92" y="22" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="50.0">1  Problem formulation</text>
<path class="flow-arrow" d="M320.0,68 V91" marker-end="url(#fx1b)"/>
<rect class="flow-box phase1" x="92" y="94" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="122.0">2  Setting objectives & overall plan</text>
<path class="flow-arrow" d="M320.0,140 V163" marker-end="url(#fx1b)"/>
<rect class="flow-box phase1" x="92" y="166" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="194.0">3  Model conceptualization</text>
<path class="flow-arrow" d="M320.0,212 V235" marker-end="url(#fx1b)"/>
<rect class="flow-box phase1" x="92" y="238" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="266.0">4  Data collection</text>
<path class="flow-arrow" d="M320.0,284 V307" marker-end="url(#fx1b)"/>
<rect class="flow-box phase1" x="92" y="310" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="338.0">5  Model translation</text>
<path class="flow-arrow" d="M320.0,356 V379" marker-end="url(#fx1b)"/>
<rect class="flow-box phase2" x="92" y="382" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="410.0">6  Verification (does it work?)</text>
<path class="flow-arrow" d="M320.0,428 V451" marker-end="url(#fx1b)"/>
<rect class="flow-box phase2" x="92" y="454" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="482.0">7  Validation (is it the right model?)</text>
<path class="flow-arrow" d="M320.0,500 V523" marker-end="url(#fx1b)"/>
<rect class="flow-box phase2" x="92" y="526" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="554.0">8  Experimental design</text>
<path class="flow-arrow" d="M320.0,572 V595" marker-end="url(#fx1b)"/>
<rect class="flow-box phase3" x="92" y="598" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="626.0">9  Production run & analysis</text>
<path class="flow-arrow" d="M320.0,644 V667" marker-end="url(#fx1b)"/>
<rect class="flow-box phase3" x="92" y="670" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="698.0">10  More runs needed?</text>
<path class="flow-arrow" d="M320.0,716 V739" marker-end="url(#fx1b)"/>
<rect class="flow-box phase4" x="92" y="742" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="770.0">11  Documentation & reporting</text>
<path class="flow-arrow" d="M320.0,788 V811" marker-end="url(#fx1b)"/>
<rect class="flow-box phase4" x="92" y="814" width="456" height="46" rx="10"/>
<text class="flow-text" x="320.0" y="842.0">12  Implementation</text>
<path class="flow-loop" d="M92,405.0 H52 V189.0 H89" marker-end="url(#fx1b)"/>
<text class="flow-label" x="60" y="280.0" transform="rotate(-90 60 280.0)" text-anchor="middle">revise the model</text>
<path class="flow-loop" d="M548,693.0 H604 V549.0 H551" marker-end="url(#fx1b)"/>
<text class="flow-label" x="596" y="604.0" transform="rotate(90 596 604.0)" text-anchor="middle">re-run with new seeds</text>
</svg>
<figcaption>Fig 1.1 — Steps in a simulation study. Colour marks the four phases of §1.9: problem definition (steps 1–3), translation and data (4–5), verification, validation and design (6–8), analysis to implementation (9–12). The two dashed returns are the part the marks are really for: a <em>no</em> at verification goes back to model translation, and a <em>no</em> at validation goes back to model conceptualization. <button class="page-chip" type="button" data-page="n1p13">n1 p13</button></figcaption>
</figure>
<ol>
<li><strong>Problem formulation:</strong> state clearly what problem is to be solved.</li>
<li><strong>Setting of objectives &amp; overall plan:</strong> decide what questions the study must answer and how to answer them.</li>
<li><strong>Model conceptualization:</strong> build the abstract model — start simple and add detail only where it is needed.</li>
<li><strong>Data collection:</strong> gather the arrival rates, service times and other inputs.</li>
<li><strong>Model translation:</strong> code the model in a simulation language (GPSS, SIMSCRIPT, Arena).</li>
<li><strong>Verification:</strong> does the program do what we intended? (correct input gives correct output)</li>
<li><strong>Validation:</strong> does the model represent the real system? (compare its behaviour with the actual system)</li>
<li><strong>Experimental design:</strong> how many runs, how long, and which factors to vary.</li>
<li><strong>Production run &amp; analysis:</strong> execute the runs and analyse the output statistically.</li>
<li><strong>More runs?</strong> repeat if more accuracy is required.</li>
<li><strong>Documentation &amp; reporting:</strong> record the model, its assumptions and its results.</li>
<li><strong>Implementation:</strong> apply the findings to the real system.</li>
</ol>
<p><strong>The four phases</strong> into which the steps group:</p>
<table class="comparison-table">
<tr><th>Phase</th><th>Name</th><th>Steps</th></tr>
<tr><td>1</td><td>Problem definition &amp; conceptual modelling</td><td>1, 2, 3</td></tr>
<tr><td>2</td><td>Data collection &amp; model translation</td><td>4, 5</td></tr>
<tr><td>3</td><td>Verification, validation &amp; experimental design</td><td>6, 7, 8</td></tr>
<tr><td>4</td><td>Production runs, analysis &amp; implementation</td><td>9, 10, 11, 12</td></tr>
</table>
<p><strong>The flowchart and its feedback loops.</strong> The steps are drawn as a sequence, but the diagram is not a straight line: a <em>no</em> answer to <strong>verification</strong> sends control back to step 5 (model translation), a <em>no</em> answer to <strong>validation</strong> sends it back to step 3 (model conceptualization), and after analysis step 10 asks "more runs?" and returns to step 8 (experimental design). This iteration is what makes the study trustworthy — no model survives its first contact with the data unchanged, and an exam answer is expected to show the three return arrows, not only the twelve boxes.</p>`},
  {year:"2010 F", marks:"10", repeats:4, q:"Discuss real-time simulation with an example. Mention purposes and limitations of simulation.", occ:[{year:"2011 C", marks:"3+7", q:"Explain real time simulation with example? Explain the type of simulation models"}, {year:"2010 F", marks:"4+3+3", q:"Discuss real-time simulation with an example. Mention purposes of using simulation. What are the limitations of simulation?"}, {year:"2010 F", marks:"3+3", q:"Mention purposes of using simulation. What are the limitations of simulation?"}, {year:"2010 C", marks:"5", q:"Explain the limitations of Simulation Techniques"}],
   answer:`<h4>Answer</h4>
<p><strong>Real-Time Simulation:</strong> The model runs at the same speed as the actual system. The simulation clock advances in real-world time.</p>
<p><strong>Example — Flight Simulator:</strong> A flight simulator creates a virtual cockpit with realistic controls, instruments, and visual displays. When a pilot moves the control stick, the simulated aircraft responds in real-time. Weather conditions, engine failures, and emergencies can be simulated to train pilots safely. The simulation must process inputs and update outputs at the same rate as a real aircraft.</p>
<h4>Purposes of Simulation</h4>
<ol>
<li>To reduce failure and meet specifications</li>
<li>To prevent under/over-utilization of resources</li>
<li>To eliminate unforeseen bottlenecks</li>
<li>To optimize system performance</li>
<li>To test new designs before implementation</li>
</ol>
<h4>Limitations</h4>
<ol>
<li>Requires art and experience to build good models</li>
<li>Results may be difficult to interpret</li>
<li>Can be time consuming and expensive</li>
<li>May not produce exact answers — only estimates</li>
</ol>`},
  {year:"2019 F", marks:"5", repeats:3, q:"Explain the concept of System. Differentiate between Continuous and Discrete, Deterministic and Stochastic system with example.", occ:[{year:"2019 F", marks:"5", q:"Explain the concept of System. Differentiate between Continuous and discrete, Deterministic and Stochastic system with example"}],
   answer:`<h4>Answer</h4>
<p><strong>System:</strong> A system (from Greek 'systema') is a group of objects joined together in regular interaction or interdependence toward the accomplishment of some purpose. It consists of entities, attributes, activities, events, and state variables.</p>
<p><strong>Example:</strong> A banking system consists of customers, tellers, ATMs, and accounts — all interacting to provide banking services.</p>
<h4>Continuous vs Discrete System</h4>
<table><tr><th>Continuous System</th><th>Discrete System</th></tr>
<tr><td>State changes are predominantly smooth</td><td>State changes are predominantly discontinuous</td></tr>
<tr><td>Modeled by differential equations</td><td>Modeled by event-driven logic</td></tr>
<tr><td>Example: Head of water behind a dam changes smoothly</td><td>Example: Number of customers in bank changes at discrete points</td></tr></table>
<h4>Deterministic vs Stochastic System</h4>
<table><tr><th>Deterministic System</th><th>Stochastic System</th></tr>
<tr><td>No random elements, no uncertainty</td><td>One or more random elements</td></tr>
<tr><td>Same output for same inputs every time</td><td>Different output for same inputs each run</td></tr>
<tr><td>Example: P(t) = P₀eʳᵗ (population growth), F = ma</td><td>Example: Stock market model (depends on investor behavior, economic indicators)</td></tr></table>`},
  {year:"2014 F", marks:"10", repeats:3, q:"Explain the ways to study a system. What are the criteria of classifying Simulation models? Brief it with suitable example.", occ:[{year:"2014 F", marks:"3+7", q:"Explain the ways to study a system. What are tpe criteria of classifying Simulation models? Brief it with suitable example"}, {year:"2014 F", marks:"7", q:"What are the criteria of classifying Simulation models? Brief it with suitable example"}],
   answer:`<h4>Answer</h4>
<p><strong>Ways to Study a System:</strong></p>
<ol>
<li><strong>Experiment with actual system:</strong> Directly test the real system (costly, may be dangerous)</li>
<li><strong>Experiment with model of system:</strong> Build a model and experiment (safer, cheaper)</li>
</ol>
<p>Models can be: <strong>Physical models</strong> (tangible 3D representations) or <strong>Mathematical models</strong> (equations and algorithms).</p>
<p>Mathematical models can be solved <strong>analytically</strong> (exact solutions) or by <strong>simulation</strong> (numerical experimentation).</p>
<h4>Classification Criteria for Simulation Models</h4>
<table><tr><th>Criterion</th><th>Types</th><th>Example</th></tr>
<tr><td>Nature of output</td><td><strong>Deterministic</strong> vs <strong>Stochastic</strong></td><td>F=ma (deterministic) vs Stock market (stochastic)</td></tr>
<tr><td>Time change</td><td><strong>Continuous</strong> vs <strong>Discrete</strong></td><td>Water dam (continuous) vs Bank queue (discrete)</td></tr>
<tr><td>Time dependency</td><td><strong>Static</strong> vs <strong>Dynamic</strong></td><td>Supply-demand (static) vs Population growth (dynamic)</td></tr>
<tr><td>Scale</td><td><strong>Physical</strong> vs <strong>Mathematical</strong></td><td>Ship model (physical) vs Equation model (mathematical)</td></tr></table>`},
  {year:"2011 F", marks:"10", repeats:3, q:"Define simulation. Explain the ways to study a system. Point out the areas where Simulation and Modeling can be used.", occ:[{year:"2011 F", marks:"4", q:"Point out the areas where the Simulation and Modeling can be used"}, {year:"2019 F", marks:"", q:"Application areas of simulation"}, {year:"2019 F", marks:"5", q:"Short Note: Application areas of simulation"}],
   answer:`<h4>Answer</h4>
<p><strong>Simulation</strong> is the imitation of real-world process or system over time. It involves creating a model and conducting experiments to understand behavior or evaluate strategies.</p>
<h4>Ways to Study a System</h4>
<ol>
<li><strong>Experiment with actual system:</strong> Directly test (e.g., test-drive a car)</li>
<li><strong>Experiment with model:</strong>
  <ul>
  <li><strong>Physical model:</strong> Scale models (ship, building)</li>
  <li><strong>Mathematical model:</strong> Analytical solution or Simulation</li>
  </ul></li>
</ol>
<h4>Application Areas</h4>
<ol>
<li><strong>Manufacturing:</strong> Process optimization, design testing, employee training</li>
<li><strong>Healthcare:</strong> Medical procedure training, patient flow management</li>
<li><strong>Transportation:</strong> Traffic management, vehicle design, route optimization</li>
<li><strong>Finance:</strong> Market value prediction, risk analysis, portfolio management</li>
<li><strong>Military:</strong> Combat training, mission planning, strategy development</li>
<li><strong>Telecommunications:</strong> Network design, capacity planning</li>
</ol>`},
  {year:"2011 C", marks:"3+7", repeats:3, q:"Explain real time simulation with example. Explain the type of simulation models", occ:[{year:"2011 C", marks:"3+7", q:"Explain real time simulation with example? Explain the type of simulation models"}, {year:"2010 F", marks:"4+3+3", q:"Discuss real-time simulation with an example. Mention purposes of using simulation. What are the limitations of simulation?"}, {year:"2011 C", marks:"7", q:"Explain the type of simulation models"}],
   answer:`<h4>Answer</h4>

<h4>Real-time simulation</h4>

<p>A <strong>real-time simulation</strong> is one in which the simulated clock runs at the <strong>same rate as the wall clock</strong> — one second of simulated time takes one second of real time. There is no speed-up and no slow-down: every step of the model must finish its computation inside the time the real system would have taken, so the run is under a <strong>hard timing constraint</strong>. A human operator or real hardware is normally part of the loop, so the simulation is <em>interactive</em>.</p>

<p><strong>What it needs:</strong> a real-time clock and scheduler, very fast computation (or a scaled-down model), input/output interfaces to the physical equipment, and a human–machine interface. If any step overruns its time budget the run is invalid, which is why real-time models are kept as simple as the purpose allows.</p>

<p><strong>Example — flight simulator:</strong> the trainee sits in a cockpit mock-up and moves the control column. The computer solves the aircraft equations of motion for that instant and returns the resulting pitch, roll and altitude to the instruments and to the motion platform <em>immediately</em>. Because the timing matches a real aircraft, the pilot's reflexes and workload are trained exactly as they would be in the air, with no risk and far lower cost. Other examples: operator training for a power plant or chemical process, air-traffic-control simulators, and <em>hardware-in-the-loop</em> testing where a real engine controller is wired to a simulated engine.</p>

<h4>Types of simulation models</h4>

<table class="comparison-table">

<tr><th>Basis</th><th>Types</th><th>Meaning and example</th></tr>

<tr><td>Role of time</td><td><strong>Static</strong> / <strong>Dynamic</strong></td><td>Static: time plays no part — the Monte Carlo estimate of &#960;. Dynamic: the state evolves with time — a queue over a working day.</td></tr>

<tr><td>Randomness</td><td><strong>Deterministic</strong> / <strong>Stochastic</strong></td><td>Deterministic: fixed input gives fixed output — constant inter-arrival times. Stochastic: at least one input is random — exponential inter-arrival times.</td></tr>

<tr><td>State change</td><td><strong>Continuous</strong> / <strong>Discrete</strong></td><td>Continuous: state varies smoothly, described by differential equations — a tank level. Discrete: the state jumps at events — the number of customers in a bank.</td></tr>

<tr><td>Clock advance</td><td><strong>Time-driven</strong> / <strong>Event-driven</strong></td><td>Time-driven: fixed increment &#916;t each step. Event-driven: the clock jumps to the next scheduled event.</td></tr>

<tr><td>Termination</td><td><strong>Terminating</strong> / <strong>Steady-state</strong></td><td>Terminating: a definite end event — the bank closes at 5 p.m. Steady-state: runs indefinitely and we estimate long-run averages.</td></tr>

<tr><td>Population</td><td><strong>Open</strong> / <strong>Closed</strong></td><td>Open: entities enter and leave — a supermarket. Closed: a fixed population circulates — machines that are repaired and put back into service.</td></tr>

</table>

<p>Real-time running is a further <em>mode of operation</em> rather than a separate class: any of the models above can be run in real time, interactively, or as a pure batch run.</p>`},
  {year:"2015 F", marks:"10", repeats:2, q:"What do you mean by simulation and modeling? Explain the steps in the simulation study.", occ:[{year:"2015 F", marks:"3+7", q:"What do you mean by simulation and modeling? Explain the steps in the simulation study?"}, {year:"2015 F", marks:"3", q:"What do you mean by simulation and modeling?"}],
   answer:`<h4>Answer</h4>
<p><strong>Simulation</strong> is the imitation of real-world process or system over time. It involves designing a model and conducting experiments to understand system behavior.</p>
<p><strong>Modeling</strong> is the process of representing a model which includes its construction and working. The model is similar to the real system and helps analyze and predict the effect of changes.</p>
<p><strong>12 Steps in Simulation Study:</strong></p>
<ol>
<li><strong>Problem Formulation:</strong> Clearly define the problem</li>
<li><strong>Setting Objectives:</strong> Determine goals and overall plan</li>
<li><strong>Model Conceptualization:</strong> Build abstract model — start simple, add complexity</li>
<li><strong>Data Collection:</strong> Gather input data (arrival rates, service times)</li>
<li><strong>Model Translation:</strong> Code the model in simulation language</li>
<li><strong>Verification:</strong> Does the code do what we intended?</li>
<li><strong>Validation:</strong> Does the model accurately represent reality?</li>
<li><strong>Experimental Design:</strong> Plan experiments — parameters to vary, replications</li>
<li><strong>Production Runs & Analysis:</strong> Execute and analyze output statistically</li>
<li><strong>More Runs?</strong> If more accuracy needed, run again</li>
<li><strong>Documentation & Reporting:</strong> Document everything for decision-makers</li>
<li><strong>Implementation:</strong> Apply the simulation findings</li>
</ol>
<p>These 12 steps are iterative — you may go back to earlier steps if problems are found during verification or validation.</p>`},
  {year:"2012 C", marks:"10", repeats:2, q:"Define real time simulation. Mention the advantages and disadvantages of simulation.", occ:[{year:"2012 C", marks:"", q:"Define real time simulation. Mention the advaJ 'tages ·and disadvantages of simulation. What are the purposes !:.for which simulation can be used? ) 2+4+4 \\"}, {year:"2012 C", marks:"4+4", q:"Mention the advantages and disadvantages of simulation. What are the purposes for which simulation can be used?"}],
   answer:`<h4>Answer</h4>
<p><strong>Real-Time Simulation:</strong> A simulation where the model runs at the same speed as the actual system. The simulation clock advances in real-world time. It is used when the simulation must interact with real-world components or human operators in real-time.</p>
<p><strong>Examples:</strong> Flight simulators for pilot training, military combat training simulators, vehicle testing (hardware-in-the-loop), medical procedure simulators.</p>
<h4>Advantages of Simulation</h4>
<ol>
<li>Useful for sensitivity analysis of complex systems</li>
<li>Suitable for analyzing complex problems that cannot be solved analytically</li>
<li>Can be used when other tools are not applicable</li>
<li>Tool for testing new policies & decision rules without disrupting the real system</li>
<li>Can compress or expand time — observe years of operation in minutes</li>
<li>Can identify bottlenecks and inefficiencies in system design</li>
</ol>
<h4>Disadvantages of Simulation</h4>
<ol>
<li>Building a model requires art that is learned through experience</li>
<li>Results may be complex to interpret</li>
<li>May be time consuming and expensive</li>
<li>Each run produces only estimates, not exact answers</li>
</ol>`},
  {year:"2025 M", marks:"2", repeats:1, q:"Define system simulation and give one example.",
   answer:`<h4>Answer</h4>
<p><strong>System Simulation</strong> is the imitation of the operation of a real-world process or system over time. It involves designing a model of a real system and conducting experiments with this model to understand its behavior or evaluate strategies for its operation.</p>
<p><strong>Example:</strong> A flight simulator used to train pilots. The simulator models the aircraft, weather conditions, and airport environment, allowing pilots to practice without risk. The simulation runs in real-time, responding to pilot inputs just like an actual aircraft would.</p>`},
  {year:"2011 C", marks:"5", repeats:1, q:"Differentiate between discrete system simulation and continuous system simulation",
   answer:`<h4>Answer</h4>

<p>Both are dynamic simulation models; they differ in <strong>how the state of the system changes with time</strong> — and therefore in the mathematics, the clock mechanism and the software used.</p>

<table class="comparison-table">

<tr><th>Point of comparison</th><th>Discrete system simulation</th><th>Continuous system simulation</th></tr>

<tr><td>State variable</td><td>Changes only at separate points in time (events); constant in between</td><td>Changes continuously with time</td></tr>

<tr><td>Nature of the variable</td><td>Integer/countable — number of customers, machines busy, queue length</td><td>Real-valued — temperature, pressure, level, velocity</td></tr>

<tr><td>Mathematical model</td><td>Probability distributions, difference equations, Markov chains, queuing theory</td><td>Differential equations (ordinary or partial)</td></tr>

<tr><td>Time advance</td><td>Next-event time advance — the clock jumps from event to event</td><td>Fixed time increment &#916;t, stepped by a numerical integration routine</td></tr>

<tr><td>Typical event</td><td>Arrival of a customer, completion of service, machine breakdown</td><td>None as such — only the passage of time; a threshold crossing may act as one</td></tr>

<tr><td>Output</td><td>Statistical counters: mean wait, utilisation, queue-length distribution</td><td>Continuous trajectories y(t), i.e. graphs of the variables against time</td></tr>

<tr><td>Languages/tools</td><td>GPSS, SIMSCRIPT, SLAM, Arena, SimPy</td><td>CSSL, CSMP, ACSL, DYNAMO, Simulink; analog/hybrid computers</td></tr>

<tr><td>Examples</td><td>Bank teller queue, hospital OPD, telephone exchange, manufacturing shop</td><td>Tank filling, missile trajectory, population growth, RLC circuit, pure pursuit problem</td></tr>

</table>

<p><strong>Discrete:</strong> a bank with one teller. The only quantities that matter are how many customers are waiting and whether the teller is busy; both change instantly when a customer arrives or a service ends. Between events nothing happens, so the simulation clock is simply moved to the next event time.</p>

<p><strong>Continuous:</strong> the water level in a tank being filled. The level h(t) obeys dh/dt = (Q&#8202;in &#8722; Q&#8202;out)/A, an ordinary differential equation. The level changes at every instant, so the simulation advances in small steps of &#916;t and integrates the equation numerically (Euler, Runge–Kutta).</p>

<p><strong>Hybrid simulation</strong> mixes the two — e.g. a chemical process whose flow rates are continuous but which trips a discrete alarm when a temperature limit is crossed.</p>`},
  {year:"2010 C", marks:"10", repeats:1, q:"What is system modeling? What are the types of system models? Explain dynamic physical model with an example.", occ:[{year:"2010 C", marks:"2+2+6", q:"What is system modeling? What are the types of system :i;nodels? Explain dynamic physical model with an example"}],
   answer:`<h4>Answer</h4>
<p><strong>System Modeling:</strong> The process of representing a model which includes its construction and working. The model is similar to the real system, helping analyze and predict effects of changes.</p>
<h4>Types of System Models</h4>
<p><strong>1. Physical Model:</strong> Tangible 3D representation of a real system.</p>
<ul>
<li><strong>Scale-Down Model:</strong> For large systems (bridges, airplanes, buildings)</li>
<li><strong>Scale-Up Model:</strong> For tiny particles (molecules, electrons, microstructures)</li>
<li><strong>Full-Scale Model:</strong> Actual size (e.g., airplane crash testing)</li>
</ul>
<p><strong>2. Mathematical Model:</strong> Uses equations, inequalities, and functions.</p>
<ul>
<li><strong>Static:</strong> Does not consider changes over time (supply-demand)</li>
<li><strong>Dynamic:</strong> Describes how system evolves over time (population growth)</li>
<li><strong>Analytical:</strong> Exact mathematical expressions</li>
<li><strong>Numerical:</strong> Computational approximation methods</li>
</ul>
<h4>Dynamic Physical Model - Example</h4>
<p>A <strong>wind tunnel model</strong> of an airplane is a dynamic physical model. The airplane model is placed in the wind tunnel, and air is blown at various speeds. The forces acting on the model change dynamically with airspeed, angle of attack, etc. Engineers observe how lift and drag change over time to optimize aircraft design.</p>`},
  {year:"2010 C", marks:"3", repeats:1, q:"Differentiate between deterministic and stochastic simulation", occ:[{year:"2010 C", marks:"", q:"Differentiate between deterministic and stochastic simulation. . 3+7 I~ Explain distributed lag model. t I. a rrivals of 1~"}],
   answer:`<h4>Answer</h4>

<p>A <strong>deterministic</strong> simulation has no random input: the model's output is completely fixed by its input data and initial conditions, so running it twice gives exactly the same answer. A <strong>stochastic</strong> simulation contains at least one random variable (an inter-arrival time, a service time, a demand), so each run is only one <em>sample</em> and repeated runs give different results.</p>

<table class="comparison-table">

<tr><th>Point</th><th>Deterministic simulation</th><th>Stochastic simulation</th></tr>

<tr><td>Input</td><td>All values known exactly</td><td>At least one input drawn from a probability distribution</td></tr>

<tr><td>Output for the same input</td><td>Always identical</td><td>Different every run</td></tr>

<tr><td>Mathematical form</td><td>Algebraic/difference/differential equations</td><td>Equations containing random variables</td></tr>

<tr><td>Random numbers needed</td><td>No</td><td>Yes — pseudo-random numbers drive the sampling</td></tr>

<tr><td>Number of runs</td><td>One run is enough</td><td>Many replications; results are reported as a mean with a confidence interval</td></tr>

<tr><td>Example</td><td>A bank queue in which every customer arrives exactly 5 min apart and is served in exactly 4 min</td><td>The same bank with exponentially distributed arrivals and service times</td></tr>

</table>

<p><strong>Point to write in the exam:</strong> a deterministic model is a special case of a stochastic one in which the variance is zero. Real service systems are almost always stochastic — hence the whole apparatus of random-number generation, input modelling, warm-up removal and output analysis belongs to stochastic simulation.</p>`}
]
};

;
/* ch2.js */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS[2] = {
learn: `
<h2>2.1 Monte Carlo Method</h2>
<p>The <strong>Monte Carlo method</strong> is a computational technique that uses <em>random sampling</em> to obtain numerical results for problems that might be deterministic in principle. It was developed in the <strong>1940s</strong> by <strong>John Von Neumann</strong> and other physicists working on the Manhattan Project to study neutron scattering.</p>
<div class="concept-box">
<h4>Basic Philosophy</h4>
<p>Use <strong>randomness</strong> to approximate <strong>deterministic</strong> quantities. Generate random inputs → perform computation → aggregate results to get an estimate.</p>
</div>

<h3>Steps in Monte Carlo Method</h3>
<ol>
<li><strong>Define the domain</strong> of possible inputs</li>
<li><strong>Generate random inputs</strong> from a probability distribution over the domain</li>
<li><strong>Perform a deterministic computation</strong> on the inputs</li>
<li><strong>Aggregate the results</strong> to get the final answer</li>
</ol>

<h3>Monte Carlo Integration</h3>
<p>Used to estimate definite integrals using random numbers:</p>
<div class="formula-box">I ≈ (b - a)/N × Σf(xᵢ) where xᵢ are random numbers in [a, b]</div>
<p>The actual value of the integral: I = ∫ₐᵇ f(x)dx</p>

<div class="concept-box asked">
<h4>There are two Monte Carlo integration methods — learn both</h4>
<p>They give different estimates for the same integral, so you must be able to recognise which one a question is asking for.</p>
<p><strong>1. Sample-mean (average value) method</strong> — the one used for the cubic on this page. Generate Rᵢ uniform on [0,1], map them into [a, b] with xᵢ = a + (b − a)Rᵢ, evaluate f at each xᵢ and average:</p>
<div class="formula-box">I ≈ (b − a)/N × Σ f(xᵢ)</div>
<p><strong>2. Hit-or-miss (rectangle) method</strong> — the one used in the class notes, worked on ∫₀³x²dx below. Enclose the area in a rectangle, scatter points (x, y) through it, and count how many land under the curve:</p>
<div class="formula-box">I ≈ (b − a) × (F(b) − F(a)) × n/N</div>
<p>Method 1 needs one random number per sample; method 2 needs two (one for x, one for y). Method 1 is more accurate for the same N because it uses the function value directly instead of a yes/no decision.</p>
</div>

<h3>Method 1 — Sample-Mean Integration</h3>
<div class="worked">
<div class="worked-head"><span>Estimate ∫₁⁴ (x + 4)³ dx by the sample-mean method</span><span class="meta">N = 6</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p37">n2 p37</button></p>
<div class="worked-givens">
<div><span>a</span><b>1</b></div>
<div><span>b</span><b>4</b></div>
<div><span>f(x)</span><b>(x + 4)³</b></div>
<div><span>N</span><b>6</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">Exact value by calculus:
∫₁⁴ (x + 4)³ dx = [ (x + 4)⁴ / 4 ]₁⁴ = (8⁴ − 5⁴)/4 = (4096 − 625)/4 = 867.75</span><span class="worked-note">Compute this first — you cannot report an error without it.</span></li>
<li><span class="worked-calc">Map each uniform Rᵢ into the interval:  xᵢ = a + (b − a)Rᵢ = 1 + 3Rᵢ</span>
<table>
<tr><th>i</th><th>Rᵢ</th><th>xᵢ = 1 + 3Rᵢ</th><th>f(xᵢ) = (xᵢ + 4)³</th></tr>
<tr><td>1</td><td>0.12</td><td>1.36</td><td>153.99</td></tr>
<tr><td>2</td><td>0.34</td><td>2.02</td><td>218.17</td></tr>
<tr><td>3</td><td>0.56</td><td>2.68</td><td>298.08</td></tr>
<tr><td>4</td><td>0.78</td><td>3.34</td><td>395.45</td></tr>
<tr><td>5</td><td>0.90</td><td>3.70</td><td>456.53</td></tr>
<tr><td>6</td><td>0.47</td><td>2.41</td><td>263.37</td></tr>
<tr><td><strong>Total</strong></td><td>—</td><td>—</td><td><strong>1785.59</strong></td></tr>
</table>
<span class="worked-note">xᵢ = 1 + 3Rᵢ spreads the six values evenly across [1, 4] — this is the only place the interval enters the calculation. Σ f(xᵢ) is the last column added down.</span></li>
<li><span class="worked-calc">I ≈ (b − a)/N × Σ f(xᵢ) = 3/6 × 1785.59 = 0.5 × 1785.59 = 892.80</span></li>
<li><span class="worked-calc">Error = |estimate − exact| = |892.80 − 867.75| = 25.05
Relative error = 25.05 / 867.75 × 100% = 2.89%</span></li>
</ol>
<div class="worked-result"><span>I ≈ 892.80</span><b>exact 867.75 · error 25.05 (2.89%)</b></div>
</div>

<h3>Method 2 — Hit-or-Miss (Rectangle) Integration</h3>

<figure class="figure-wrap">

<svg class="figure wide" viewBox="0 0 700 430" role="img" aria-label="Hit-or-miss Monte Carlo for the integral from 0 to 3 of x squared. A rectangle from x equals 0 to 3 and y equals 0 to 9 encloses the rising curve y equals x squared. Ten scattered points are plotted; the four that fall below the curve are filled and the six above it are hollow.">

<rect class="fig-fill" x="70" y="60" width="490" height="300" opacity="0.06"/>
<rect class="fig-node" x="70" y="60" width="490" height="300" fill="none"/>
<path class="fig-fill" d="M70,360 L151.7,351.7 L233.3,326.7 L315,285 L396.7,226.7 L478.3,151.7 L560,60 L560,360 Z"/>
<path class="fig-curve" d="M70,360 L151.7,351.7 L233.3,326.7 L315,285 L396.7,226.7 L478.3,151.7 L560,60"/>

<path class="fig-axis" d="M70,60 V372"/>
<path class="fig-axis" d="M58,360 H566"/>
<path class="fig-grid" d="M233.3,360 V60 M396.7,360 V60 M70,260 H560 M70,160 H560"/>
<text class="fig-t sm" x="70" y="378">0</text>
<text class="fig-t sm" x="233.3" y="378">1</text>
<text class="fig-t sm" x="396.7" y="378">2</text>
<text class="fig-t sm" x="560" y="378">3</text>
<text class="fig-t sm end" x="62" y="364">0</text>
<text class="fig-t sm end" x="62" y="264">3</text>
<text class="fig-t sm end" x="62" y="164">6</text>
<text class="fig-t sm end" x="62" y="64">9</text>

<circle class="fig-dot" cx="70" cy="360" r="4.5"/>
<circle class="fig-dot" cx="496.6" cy="136.9" r="4.5"/>
<circle class="fig-dot" cx="364.5" cy="313.4" r="4.5"/>
<circle class="fig-dot" cx="416.9" cy="287.2" r="4.5"/>
<circle class="fig-dot out" cx="362.4" cy="171.7" r="4.5"/>
<circle class="fig-dot out" cx="212.1" cy="254.7" r="4.5"/>
<circle class="fig-dot out" cx="339.5" cy="120.7" r="4.5"/>
<circle class="fig-dot out" cx="207.5" cy="219.4" r="4.5"/>
<circle class="fig-dot out" cx="467.2" cy="75.7" r="4.5"/>
<circle class="fig-dot out" cx="178.9" cy="262.6" r="4.5"/>

<text class="fig-t pri start" x="505" y="178">y = x²</text>

<text class="fig-t sm start" x="70" y="26">Rectangle = (b − a)(F(b) − F(a)) = 3 × 9 = 27</text>
<circle class="fig-dot" cx="86" cy="44" r="5"/>
<text class="fig-t sm start" x="98" y="48">inside — y − x² ≤ 0, counts as n</text>
<circle class="fig-dot out" cx="330" cy="44" r="5"/>
<text class="fig-t sm start" x="342" y="48">outside — y − x² &gt; 0, ignored</text>

<text class="fig-t sm start" x="70" y="400">The ten dots are the ten rows of the worked table below: n = 4 inside of N = 10, so</text>
<text class="fig-t sm start" x="70" y="416">I ≈ 27 × 4/10 = 10.8 against an exact 9 — an error of 20% on ten points.</text>

</svg>

<figcaption>Fig 2.1 — The hit-or-miss rectangle for ∫<sub>0</sub><sup>3</sup>x²dx. The shaded area is what n/N estimates: points land uniformly in the whole rectangle, so the fraction under the curve approximates area/rectangle — here 4/10 against a true 9/27 = 1/3. The ten dots are exactly the ten rows of the worked table, so the picture and the arithmetic can be checked against each other.</figcaption>

</figure>
<p>This is the method used in the class notes, and it is the one most exam questions expect. The area is boxed into a rectangle, points are scattered through the rectangle, and a point counts if it lands <strong>below the curve</strong>.</p>
<div class="worked">
<div class="worked-head"><span>Estimate ∫₀³ x² dx by the hit-or-miss method</span><span class="meta">Lesson example · N = 10</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p37">n2 p37</button></p>
<div class="worked-givens">
<div><span>a</span><b>0</b></div>
<div><span>b</span><b>3</b></div>
<div><span>f(x)</span><b>x²</b></div>
<div><span>N</span><b>10</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">y = f(x) = x²
At x = a = 0:  f(0) = 0
At x = b = 3:  f(3) = 9</span></li>
<li><span class="worked-calc">Boundaries:   0 &lt; x &lt; 3   and   0 &lt; y &lt; 9
Area of rectangle = (b − a) × (F(b) − F(a)) = (3 − 0) × (9 − 0) = 27</span></li>
<li><span class="worked-calc">Decision rule for one point (x, y):
if  y − F(x) ≤ 0   the point is INSIDE (under the curve)
otherwise          the point is OUTSIDE</span></li>
<li><span class="worked-calc">Scatter the points and test each one:</span>
<table>
<tr><th>S.N.</th><th>x</th><th>y</th><th>y − x²</th><th>Remark</th></tr>
<tr><td>1</td><td>0</td><td>0</td><td>0.000</td><td>In</td></tr>
<tr><td>2</td><td>1.79</td><td>5.65</td><td>2.446</td><td>Out</td></tr>
<tr><td>3</td><td>0.87</td><td>3.16</td><td>2.403</td><td>Out</td></tr>
<tr><td>4</td><td>1.65</td><td>7.18</td><td>4.457</td><td>Out</td></tr>
<tr><td>5</td><td>0.842</td><td>4.219</td><td>3.510</td><td>Out</td></tr>
<tr><td>6</td><td>2.612</td><td>6.693</td><td>−0.130</td><td>In</td></tr>
<tr><td>7</td><td>1.803</td><td>1.399</td><td>−1.852</td><td>In</td></tr>
<tr><td>8</td><td>2.432</td><td>8.53</td><td>2.615</td><td>Out</td></tr>
<tr><td>9</td><td>2.124</td><td>2.184</td><td>−2.327</td><td>In</td></tr>
<tr><td>10</td><td>0.667</td><td>2.921</td><td>2.476</td><td>Out</td></tr>
<tr><td><strong>Total</strong></td><td colspan="3">points inside (y − x² ≤ 0)</td><td><strong>4 / 10</strong></td></tr>
</table>
<span class="worked-note">x must be drawn in [0, 3] and y in [0, 9] — not both in [0, 1]. A point exactly on the curve counts as inside, which is why (0, 0) with y − x² = 0 is an "In".</span></li>
<li><span class="worked-calc">I ≈ Area of rectangle × n/N = 27 × 4/10 = 10.8</span></li>
<li><span class="worked-calc">Exact value:  ∫₀³ x² dx = [x³/3]₀³ = 27/3 = 9
Error = |10.8 − 9| = 1.8       Relative error = 1.8/9 × 100% = 20%</span></li>
</ol>
<div class="worked-result"><span>I ≈ 10.8</span><b>exact 9 · error 1.8 (20%)</b></div>
</div>
<div class="concept-box warn">
<h4>The count n is where the marks are lost</h4>
<p>Everything else in this method is mechanical, so <strong>tabulate the n/N count carefully</strong> — one point classified the wrong way changes the answer by 2.7 (= 27/10) here. Check that the In and Out counts add up to N before you compute the integral.</p>
</div>

<h3>Error and Convergence of Monte Carlo Estimates</h3>
<p>The Monte Carlo estimate is a random variable, so it carries a <strong>standard error</strong> rather than a fixed error:</p>
<div class="formula-box">SE = (b − a) × s / √N &nbsp;&nbsp;&nbsp; where s² = (1/(N−1)) × Σ (f(xᵢ) − f̄)²</div>
<p>Two consequences are worth remembering:</p>
<ul>
<li><strong>Error falls only as 1/√N</strong> — to halve the error you must take four times as many samples, and to get one extra decimal digit you need 100 times as many.</li>
<li>The estimate is <strong>unbiased</strong>: E[I<sub>estimate</sub>] = I, so repeating the whole experiment many times and averaging the results converges to the true value (Law of Large Numbers).</li>
<li>A <strong>confidence interval</strong> can be quoted, e.g. I ≈ estimate ± 1.96 × SE at 95% confidence.</li>
</ul>
<div class="concept-box tip">
<h4>Variance Reduction</h4>
<p>Because plain Monte Carlo converges slowly, variance-reduction techniques are used to get a better answer from the same number of samples: <strong>antithetic variates</strong> (pair every R with 1 − R), <strong>stratified / importance sampling</strong> (sample more densely where the function contributes most), and <strong>control variates</strong> (use a correlated quantity whose exact value is known).</p>
</div>

<h3>Estimating π using Monte Carlo</h3>
<p>One of the classic applications of Monte Carlo method:</p>
<ol>
<li>Consider a circle x² + y² = r² inscribed in a square of side 2r</li>
<li>Area of circle = πr², Area of square = (2r)² = 4r²</li>
<li>Ratio = πr²/4r² = π/4</li>
<li>Generate random points (x, y) uniformly in the square</li>
<li>Count how many fall inside the circle (x² + y² ≤ r²)</li>
</ol>
<div class="formula-box">π ≈ 4 × (Points inside circle) / (Total points)</div>

<div class="concept-box asked">
<h4>Two sampling conventions — both give π ≈ 4n/N</h4>
<p><strong>First quadrant only</strong> (what the class notes use, written "X = Rand#(4), Y = Rand#(4)"): points are drawn in [0, r]², so the quarter-circle sits in a square of side r. The ratio is (πr²/4) / r² = π/4.</p>
<p><strong>Full circle</strong> (used in the worked numerical below): points are drawn in [−r, r]², so the circle sits in a square of side 2r. The ratio is πr² / (2r)² = π/4.</p>
<p>Both ratios are π/4, so both give <strong>π ≈ 4 × (points inside) / (total points)</strong>. Pick one convention, say which you used, and map your random numbers to the right range — drawing x in [0, 4] and y in [−4, 4] mixes the two and will be marked wrong.</p>
</div>

<div class="worked">
<div class="worked-head"><span>Estimate π from x² + y² = 16, full circle</span><span class="meta">r = 4 · N = 10</span></div>
<div class="worked-givens">
<div><span>Radius r</span><b>4</b></div>
<div><span>Square</span><b>[−4, 4]², area 64</b></div>
<div><span>Circle</span><b>x² + y² ≤ 16, area 16π</b></div>
<div><span>N</span><b>10</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">πr² / (2r)² = 16π / 64 = π/4
π ≈ 4 × (points inside circle) / (total points)</span></li>
<li><span class="worked-calc">Map each pair of random numbers into the square:
x = −4 + 8R₁        y = −4 + 8R₂</span>
<table>
<tr><th>P</th><th>R₁</th><th>R₂</th><th>x</th><th>y</th><th>x² + y²</th><th>≤ 16 ?</th></tr>
<tr><td>1</td><td>0.15</td><td>0.72</td><td>−2.80</td><td>1.76</td><td>10.94</td><td>Yes</td></tr>
<tr><td>2</td><td>0.63</td><td>0.31</td><td>1.04</td><td>−1.52</td><td>3.39</td><td>Yes</td></tr>
<tr><td>3</td><td>0.88</td><td>0.95</td><td>3.04</td><td>3.60</td><td>22.20</td><td>No</td></tr>
<tr><td>4</td><td>0.42</td><td>0.07</td><td>−0.64</td><td>−3.44</td><td>12.24</td><td>Yes</td></tr>
<tr><td>5</td><td>0.77</td><td>0.55</td><td>2.16</td><td>0.40</td><td>4.83</td><td>Yes</td></tr>
<tr><td>6</td><td>0.24</td><td>0.83</td><td>−2.08</td><td>2.64</td><td>11.30</td><td>Yes</td></tr>
<tr><td>7</td><td>0.95</td><td>0.36</td><td>3.60</td><td>−1.12</td><td>14.21</td><td>Yes</td></tr>
<tr><td>8</td><td>0.51</td><td>0.66</td><td>0.08</td><td>1.28</td><td>1.64</td><td>Yes</td></tr>
<tr><td>9</td><td>0.09</td><td>0.19</td><td>−3.28</td><td>−2.48</td><td>16.91</td><td>No</td></tr>
<tr><td>10</td><td>0.70</td><td>0.44</td><td>1.60</td><td>−0.48</td><td>2.79</td><td>Yes</td></tr>
<tr><td><strong>Total</strong></td><td colspan="5">points inside the circle</td><td><strong>8 / 10</strong></td></tr>
</table>
<span class="worked-note">x² + y² = 14.21 &lt; 16 is inside; x² + y² = 16.91 &gt; 16 is outside — the comparison is against r² = 16, not against r = 4.</span></li>
<li><span class="worked-calc">π ≈ 4 × 8/10 = 3.2</span></li>
<li><span class="worked-calc">Error = |3.2 − 3.14159| = 0.0584
Relative error = 0.0584 / 3.14159 × 100% = 1.86%</span><span class="worked-note">Only 10 points are used so the arithmetic stays hand-workable. Because error falls as 1/√N, 10 000 points typically give π to two or three decimal places.</span></li>
</ol>
<div class="worked-result"><span>π ≈ 3.2</span><b>error 0.0584 (1.86%)</b></div>
</div>

<div class="worked">
<div class="worked-head"><span>Estimate π from x² + y² = 36 — the class numerical</span><span class="meta">r = 6 · N = 15</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p37">n2 p37</button></p>
<div class="worked-givens">
<div><span>Radius r</span><b>6</b></div>
<div><span>Square</span><b>x, y in [0, 6], area 36</b></div>
<div><span>Quarter circle</span><b>area 9π</b></div>
<div><span>N</span><b>15</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">Quarter circle in a square of side r:
(πr²/4) / r² = π/4   →   π ≈ 4n/N</span><span class="worked-note">Written in the notes as X = Rand#(6), Y = Rand#(6) — both coordinates in [0, 6]. With r = 6 the point is inside when x² + y² − 36 ≤ 0.</span></li>
<li><span class="worked-calc">Test each scattered point against the quarter circle:</span>
<table>
<tr><th>S.N.</th><th>x</th><th>y</th><th>x² + y² − 36</th><th>Remark</th></tr>
<tr><td>1</td><td>0</td><td>0</td><td>−36.000</td><td>In</td></tr>
<tr><td>2</td><td>4.342</td><td>2.165</td><td>−12.460</td><td>In</td></tr>
<tr><td>3</td><td>5.601</td><td>3.005</td><td>4.401</td><td>Out</td></tr>
<tr><td>4</td><td>1.668</td><td>0.967</td><td>−32.283</td><td>In</td></tr>
<tr><td>5</td><td>4.644</td><td>3.047</td><td>−5.149</td><td>In</td></tr>
<tr><td>6</td><td>3.005</td><td>4.974</td><td>−2.229</td><td>In</td></tr>
<tr><td>7</td><td>5.098</td><td>4.234</td><td>7.916</td><td>Out</td></tr>
<tr><td>8</td><td>1.664</td><td>4.339</td><td>−14.404</td><td>In</td></tr>
<tr><td>9</td><td>4.032</td><td>0.474</td><td>−19.518</td><td>In</td></tr>
<tr><td>10</td><td>3.317</td><td>5.963</td><td>10.560</td><td>Out</td></tr>
<tr><td>11</td><td>3.606</td><td>1.468</td><td>−20.842</td><td>In</td></tr>
<tr><td>12</td><td>3.937</td><td>2.874</td><td>−12.240</td><td>In</td></tr>
<tr><td>13</td><td>0.301</td><td>5.855</td><td>−1.628</td><td>In</td></tr>
<tr><td>14</td><td>3.418</td><td>5.646</td><td>7.560</td><td>Out</td></tr>
<tr><td>15</td><td>0.689</td><td>0.915</td><td>−34.688</td><td>In</td></tr>
<tr><td><strong>Total</strong></td><td colspan="2">11 In + 4 Out</td><td>—</td><td><strong>11 / 15</strong></td></tr>
</table>
<span class="worked-note">Points 1–15 are all in the first quadrant, so all the x and y values are positive. A point is inside when x² + y² − 36 ≤ 0, i.e. when x² + y² ≤ 36.</span></li>
<li><span class="worked-calc">n = 11 points inside,  N = 15
Check: 11 In + 4 Out = 15 = N ✓</span></li>
<li><span class="worked-calc">π ≈ 4 × n/N = 4 × 11/15 = 44/15 = 2.933</span></li>
<li><span class="worked-calc">Taking the true value as π = 3.14:
Error E = |π<sub>actual</sub> − π<sub>calculated</sub>| = |3.14 − 2.9333| = 0.2067
E% = E/π<sub>actual</sub> × 100% = 0.2067/3.14 × 100% = 6.58%</span></li>
</ol>
<div class="worked-result"><span>π ≈ 2.933</span><b>error 0.2067 (6.58%)</b></div>
</div>
<div class="concept-box important">
<h4>Compare the two estimates honestly</h4>
<p>Ten points gave π ≈ 3.2 (1.86% error) and fifteen points gave π ≈ 2.933 (6.58% error). More points did <em>not</em> give a better answer here — Monte Carlo error is <strong>random</strong>, not monotonic. What the 1/√N rule promises is that the error <em>tends</em> to shrink, and that to be confident of halving it you need four times as many points. Never claim a Monte Carlo estimate is better just because N is larger.</p>
</div>

<h3>Monte Carlo for Business Simulation</h3>
<p>Monte Carlo can simulate real business scenarios like inventory management, demand forecasting, and queuing problems by assigning random number ranges to probability distributions.</p>

<div class="concept-box">
<h4>Vegetable Shopkeeper — the method</h4>
<p>Given probability distributions for customers/day and kg/customer:</p>
<ol>
<li>Assign random number ranges to each probability (cumulative probability × 100)</li>
<li>Generate random numbers for each day</li>
<li>Map random numbers to number of customers</li>
<li>For each customer, generate another random number for kg ordered</li>
<li>Calculate total demand per day</li>
</ol>
<p>The ranges must tile 00–99 with no gap and no overlap, and the last cumulative probability must reach exactly 1.00 — otherwise some random numbers map to nothing.</p>
</div>

<div class="worked">
<div class="worked-head"><span>Green-vegetable ordering for a 2-day simulation</span><span class="meta">Demand &amp; inventory</span></div>
<div class="worked-givens">
<div><span>Customers/day</span><b>8, 10, 12, 14</b></div>
<div><span>p</span><b>0.35, 0.30, 0.25, 0.10</b></div>
<div><span>Kg/customer</span><b>1, 2, 3, 4</b></div>
<div><span>p</span><b>0.2, 0.4, 0.3, 0.1</b></div>
</div>
<ol class="worked-steps">
<li>Build the random-number ranges from the cumulative probabilities.
<table>
<tr><th>Customers/day</th><th>Probability</th><th>Cumulative</th><th>RN range</th></tr>
<tr><td>8</td><td>0.35</td><td>0.35</td><td>00–34</td></tr>
<tr><td>10</td><td>0.30</td><td>0.65</td><td>35–64</td></tr>
<tr><td>12</td><td>0.25</td><td>0.90</td><td>65–89</td></tr>
<tr><td>14</td><td>0.10</td><td>1.00</td><td>90–99</td></tr>
</table>
<table>
<tr><th>Kg ordered</th><th>Probability</th><th>Cumulative</th><th>RN range</th></tr>
<tr><td>1</td><td>0.2</td><td>0.2</td><td>00–19</td></tr>
<tr><td>2</td><td>0.4</td><td>0.6</td><td>20–59</td></tr>
<tr><td>3</td><td>0.3</td><td>0.9</td><td>60–89</td></tr>
<tr><td>4</td><td>0.1</td><td>1.0</td><td>90–99</td></tr>
</table>
</li>
<li>Simulate. One random number per day sets the customer count; then <strong>one random number per individual customer</strong> sets the quantity ordered.
<table>
<tr><th>Day</th><th>RN for customers</th><th>Customers</th><th>Individual RNs for kg</th><th>Kg per customer</th><th>Total demand</th></tr>
<tr><td>1</td><td>24</td><td>8</td><td>15, 47, 82, 66, 29, 91, 55, 38</td><td>1, 2, 3, 3, 2, 4, 2, 2</td><td><strong>19 kg</strong></td></tr>
<tr><td>2</td><td>71</td><td>12</td><td>22, 08, 63, 74, 45, 96, 31, 58, 88, 12, 40, 67</td><td>2, 1, 3, 3, 2, 4, 2, 2, 3, 1, 2, 3</td><td><strong>28 kg</strong></td></tr>
</table><span class="worked-note">Day 1 cost 8 individual random numbers because 8 customers were drawn; day 2 cost 12. The number of samples per day is not fixed — it follows from the day's customer count.</span></li>
<li>Average demand = (19 + 28)/2 = 23.5 kg per day</li>
</ol>
<div class="worked-result"><span>Average demand 23.5 kg/day</span><b>buy about 24 kg each morning</b></div>
</div>
<p><strong>Note on method:</strong> taking the expected value (E[kg] = 1×0.2 + 2×0.4 + 3×0.3 + 4×0.1 = 2.3 kg) and multiplying by the number of customers gives the same average but hides the day-to-day variation. A proper simulation draws an individual random number for every customer, which is what makes it possible to report the spread of demand (and therefore the risk of running out) rather than only the mean.</p>
<p>Two days is also too short to draw a conclusion — with only two demands (19 and 28) the average could move a long way in either direction. State the number of replications a real study would need, and why.</p>

<h2>2.2 Normally Distributed Random Numbers</h2>
<p>Many natural phenomena follow a <strong>normal (Gaussian) distribution</strong>. To generate normally distributed random numbers from uniform random numbers:</p>

<h3>Box-Muller Transform</h3>
<p>Given two independent uniform random numbers R₁ and R₂ on (0,1):</p>
<div class="formula-box">Z₁ = √(-2 ln R₁) × cos(2πR₂)<br>Z₂ = √(-2 ln R₁) × sin(2πR₂)</div>
<p>Z₁ and Z₂ are independent standard normal random variables (mean=0, variance=1).</p>
<p>To get normal with mean μ and standard deviation σ: <strong>X = μ + σZ</strong></p>

<h3>Central Limit Theorem Method</h3>
<p>Sum of 12 uniform random numbers approximates normal distribution:</p>
<div class="formula-box">Z = (Σᵢ₌₁¹² Rᵢ) - 6</div>
<p>where Rᵢ are uniform random numbers on (0,1). This gives approximately N(0,1).</p>

<h3>Why Summing 12 Uniform Numbers Works</h3>
<p>Each uniform number Rᵢ on (0,1) has mean 1/2 and variance 1/12. For 12 independent values the sum therefore has</p>
<div class="formula-box">mean = 12 × 1/2 = 6 &nbsp;&nbsp;&nbsp; variance = 12 × 1/12 = 1 &nbsp;&nbsp;&nbsp; so Z = Σ Rᵢ − 6 has mean 0 and variance 1</div>
<p>By the Central Limit Theorem the sum of many independent values is approximately normal, and 12 is the smallest count that makes the approximation both simple (an exact variance of 1) and acceptable in practice.</p>
<div class="worked">
<div class="worked-head"><span>Box-Muller — two normal values from two uniforms</span><span class="meta">Box-Muller</span></div>
<div class="worked-givens">
<div><span>R₁</span><b>0.35</b></div>
<div><span>R₂</span><b>0.60</b></div>
<div><span>Target μ, σ</span><b>100, 15</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">Radius term:  √(−2 ln R₁) = √(−2 ln 0.35)
ln 0.35 = −1.0498
−2 × (−1.0498) = 2.0996
√2.0996 = 1.4490</span><span class="worked-note">ln of a number below 1 is negative, so −2 ln R₁ is positive. If your radius term comes out negative or complex, R₁ is not in (0, 1).</span></li>
<li><span class="worked-calc">Angle:  2πR₂ = 2π × 0.60 = 3.7699 rad
cos(3.7699) = −0.8088      sin(3.7699) = −0.5881</span><span class="worked-note">Work in radians, not degrees. 3.7699 rad is just past π (3.1416), so both cos and sin are negative — the point is in the third quadrant.</span></li>
<li><span class="worked-calc">Z₁ = 1.4490 × cos(3.7699) = 1.4490 × (−0.8088) = −1.172
Z₂ = 1.4490 × sin(3.7699) = 1.4490 × (−0.5881) = −0.852</span><span class="worked-note">Z₁ and Z₂ are independent standard normal values (mean 0, variance 1).</span></li>
<li><span class="worked-calc">To a general normal N(μ, σ²):  X = μ + σZ
X₁ = 100 + 15 × (−1.172) = 100 − 17.58 = 82.42
X₂ = 100 + 15 × (−0.852) = 100 − 12.78 = 87.22</span></li>
</ol>
<div class="worked-result"><span>Z₁, Z₂</span><b>−1.172, −0.852</b><span>→ N(100, 15²)</span><b>82.42, 87.22</b></div>
</div>
<h3>Comparison of the Two Methods</h3>
<table class="comparison-table">
<tr><th>Aspect</th><th>Box-Muller</th><th>Central Limit (sum of 12)</th></tr>
<tr><td><strong>Accuracy</strong></td><td>Exact normal distribution</td><td>Approximate — the tails are cut off</td></tr>
<tr><td><strong>Speed</strong></td><td>Slower — needs logarithm, sine and cosine</td><td>Very fast — additions only</td></tr>
<tr><td><strong>Random numbers used</strong></td><td>2 uniforms produce 2 normal values</td><td>12 uniforms produce 1 normal value</td></tr>
<tr><td><strong>Range</strong></td><td>Unbounded, correct extreme tails</td><td>Bounded to roughly [−6, +6]</td></tr>
<tr><td><strong>Use when</strong></td><td>Tail behaviour matters (risk analysis, rare events)</td><td>Speed matters and the tails are unimportant</td></tr>
</table>
<h3>Polar (Marsaglia) Method</h3>
<p>A variant of Box-Muller that avoids the sine and cosine: generate u and v uniformly in (−1, 1) and keep the pair only while s = u² + v² &lt; 1, then</p>
<div class="formula-box">Z₁ = u × √(−2 ln s / s) &nbsp;&nbsp;&nbsp; Z₂ = v × √(−2 ln s / s)</div>
<p>It discards some pairs (about 21% of them) but each accepted pair costs far less computation than a trigonometric Box-Muller pair.</p>

<h2>2.3 Monte Carlo Method vs Stochastic Simulation</h2>
<table class="comparison-table">
<tr><th>Feature</th><th>Monte Carlo Method</th><th>Stochastic Simulation</th></tr>
<tr><td><strong>Nature</strong></td><td>Uses random numbers to solve <em>deterministic</em> problems</td><td>Models systems with <em>inherent randomness</em></td></tr>
<tr><td><strong>Purpose</strong></td><td>Numerical estimation of mathematical quantities</td><td>Study system behavior over time</td></tr>
<tr><td><strong>Time element</strong></td><td>Typically no time component</td><td>Evolves over simulated time</td></tr>
<tr><td><strong>Examples</strong></td><td>Computing π, evaluating integrals</td><td>Bank queuing, manufacturing process</td></tr>
<tr><td><strong>Randomness role</strong></td><td>Tool for computation</td><td>Inherent part of the system</td></tr>
<tr><td><strong>System model</strong></td><td>No system model needed</td><td>Requires detailed system model</td></tr>
<tr><td><strong>Output</strong></td><td>Single numerical estimate</td><td>Time-series of system states</td></tr>
</table>
<div class="concept-box tip">
<h4>Key Distinction</h4>
<p>Monte Carlo uses randomness as a <strong>computational tool</strong> to solve deterministic problems. Stochastic simulation models systems that are <strong>inherently random</strong>.</p>
</div>

<div class="example-box">
<h4>Worked example — is the coin-toss game worth playing?</h4>
<p><em>This is the notes' own example of a random process unfolding over time (note 2, p45):</em></p>
<p>“An unbiased coin is repeatedly flipped. For each flip you have to pay Rs.1 and when the difference between the head &amp; tail becomes three, you get Rs.8. If the required difference is achieved in less than 8 flips you win some money and if it is more than 8 flips you lose. Illustrate the simulation to decide whether to play this game or not.”</p>

<p><strong>Step 1 — what one game is.</strong> A game ends the moment the running difference reaches 3 — i.e. the moment either heads or tails is leading by three. Nothing else stops it.</p>

<p><strong>Step 2 — map the random numbers.</strong> One digit per flip is enough: <strong>even → Head</strong>, <strong>odd → Tail</strong>. Track the difference (H − T) after each flip, and count the flips, because the flips are what you pay for.</p>

<p><strong>Step 3 — the payoff.</strong></p>
<div class="formula-box">net = Rs.8 − (Rs.1 × number of flips) &nbsp;→&nbsp; break-even is exactly 8 flips</div>

<p><strong>Step 4 — a hand-run of eight games</strong> from one continuous digit stream (even → H, odd → T):</p>
<table>
<tr><th>Game</th><th>Digits used</th><th>H</th><th>T</th><th>Flips</th><th>Net (Rs.)</th><th>Result</th></tr>
<tr><td>1</td><td>3 8 1 4 7 2 9 5 0 6 3 3 8 1 5</td><td>6</td><td>9</td><td>15</td><td>−7</td><td>lose</td></tr>
<tr><td>2</td><td>9 2 7 4 0 6 1 8 9 3 5 7 2 4 0 6 8</td><td>10</td><td>7</td><td>17</td><td>−9</td><td>lose</td></tr>
<tr><td>3</td><td>1 9 3</td><td>0</td><td>3</td><td>3</td><td>+5</td><td>win</td></tr>
<tr><td>4</td><td>5 2 7 4 8 0 6</td><td>5</td><td>2</td><td>7</td><td>+1</td><td>win</td></tr>
<tr><td>5</td><td>9 1 3</td><td>0</td><td>3</td><td>3</td><td>+5</td><td>win</td></tr>
<tr><td>6</td><td>5 7 2 8 4 6 0</td><td>5</td><td>2</td><td>7</td><td>+1</td><td>win</td></tr>
<tr><td>7</td><td>1 9 3</td><td>0</td><td>3</td><td>3</td><td>+5</td><td>win</td></tr>
<tr><td>8</td><td>7 5 2 4 8 6 1 0 9 3 5 7 2 4 8 6 0</td><td>10</td><td>7</td><td>17</td><td>−9</td><td>lose</td></tr>
<tr><td colspan="2"><strong>Totals</strong></td><td><strong>36</strong></td><td><strong>36</strong></td><td><strong>72</strong></td><td><strong>−8</strong></td><td><strong>5 win, 3 lose</strong></td></tr>
</table>
<p>Read the totals: 5 games won, 3 lost, yet the eight games lost Rs.8 in total — an average of <strong>−Rs.1 per game</strong>, at an average of <strong>9 flips per game</strong>.</p>

<div class="concept-box warn">
<h4>Winning more often is not the same as winning money</h4>
<p>This run wins five games out of eight and still loses money: the wins pay +5, +1, +5, +1, +5, while the losses cost −7, −9 and −9. A game that pays a fixed Rs.8 is worth playing only if the <strong>mean</strong> number of flips is below 8, and “more wins than losses” says nothing about the mean.</p>
</div>

<p><strong>Step 5 — the expectation, which is the real answer.</strong> The difference H − T performs a <strong>symmetric random walk</strong>: it starts at 0 and moves ±1 on every flip, and the game stops when it first reaches ±3. The expected time for that walk to leave the interval (−3, +3) is</p>
<div class="formula-box">E[flips] = 3 × 3 = 9 &nbsp;→&nbsp; E[net] = 8 − 9 = −Rs.1 per game</div>
<p>The expectation is negative, so <strong>do not play the game</strong>. Simulating 200 000 games gives E[flips] ≈ 9.02 and E[net] ≈ −1.02, which agrees with the theory — and this is the direction the comparison should be used in: theory first, simulation as the check.</p>

<p><strong>Step 6 — the honest caveat.</strong> Eight games is far too small a sample to establish a mean; the hand-run above reached the right average only by luck. Say that the simulation <em>illustrates</em> the method, and let the decision follow from the expectation — or from thousands of replications reported as a mean with a confidence interval (Chapter 7).</p>
</div>
`,

quiz: [
  {q:"Monte Carlo method was developed during which project?", options:["Apollo Project","Manhattan Project","Gemini Project","ENIAC Project"], answer:1, explanation:"Monte Carlo method was developed in the 1940s by John Von Neumann and others working on the Manhattan Project to study neutron scattering."},
  {q:"What does the Monte Carlo method use to solve problems?", options:["Exact analytical formulas","Random sampling","Genetic algorithms","Neural networks"], answer:1, explanation:"Monte Carlo uses random sampling to obtain numerical results for problems that might be deterministic in principle."},
  {q:"The formula for Monte Carlo integration is:", options:["I = Σf(xᵢ)","I ≈ (b-a)/N × Σf(xᵢ)","I = (a+b)/2 × f(x)","I = N × f(x₀)"], answer:1, explanation:"Monte Carlo integration estimates I = ∫f(x)dx using the formula I ≈ (b-a)/N × Σf(xᵢ) where xᵢ are random numbers in [a,b]."},
  {q:"To estimate π using Monte Carlo, we use the ratio:", options:["π = 2 × (inside/total)","π = 4 × (inside/total)","π = (inside/total)","π = 6 × (inside/total)"], answer:1, explanation:"π ≈ 4 × (points inside circle)/(total points), because the ratio of circle area to square area is π/4."},
  {q:"The Box-Muller transform converts:", options:["Normal to uniform","Uniform to normal","Exponential to normal","Normal to exponential"], answer:1, explanation:"Box-Muller transform converts two independent uniform random numbers into two independent standard normal random numbers."},
  {q:"In Box-Muller: Z₁ = √(-2 ln R₁) × cos(2πR₂), what distribution does Z₁ follow?", options:["Uniform(0,1)","Exponential(1)","Standard Normal N(0,1)","Poisson(1)"], answer:2, explanation:"Z₁ follows a standard normal distribution with mean 0 and variance 1."},
  {q:"Monte Carlo method primarily solves:", options:["Problems with inherent randomness","Deterministic problems using randomness","Only queuing problems","Only integration problems"], answer:1, explanation:"Monte Carlo uses random numbers as a computational tool to solve deterministic problems like computing integrals."},
  {q:"The Central Limit Theorem method for generating normal numbers uses how many uniform numbers?", options:["6","10","12","24"], answer:2, explanation:"Sum of 12 uniform random numbers minus 6 approximates a standard normal distribution: Z = (ΣR<sub>i</sub>) - 6."},
  {q:"Which is NOT a step in Monte Carlo method?", options:["Define domain of inputs","Generate random inputs","Build a time-dependent system model","Aggregate results"], answer:2, explanation:"Building a time-dependent system model is part of stochastic simulation, not Monte Carlo. Monte Carlo doesn't typically have a time component."},
  {q:"Monte Carlo error decreases as:", options:["Number of random samples increases","Step size increases","Time increases","System complexity increases"], answer:0, explanation:"Monte Carlo error decreases as the number of random samples (N) increases. The error rate is proportional to 1/√N."}
],

past: [
  {year:"2014 F", marks:"5", repeats:5, q:"Find the value of π by using Monte Carlo simulation using x² + y² = 16. Calculate error.", occ:[{year:"2014 F", marks:"5", q:"by using Monte Carlo simulation using the equation x\"2+y\"2= 16? Also Calculate error when compared with its analytical. value"}, {year:"2011 F", marks:"", q:"Calculate the following using Monte carol simulation. 5 4 · I= f(x A 4)/3dx 1 Also Calculate error when compared with its analytical value"}, {year:"2010 F", marks:"5", q:"by using Monte Carlo simulation using the equation x2+y2=16. Also Calculate error when compared with its analytical value"}, {year:"2014 F, 2010 F", marks:"5", q:"Find the value of pi (π) by using Monte Carlo simulation using the equation x²+y²=16. Also calculate error when compared with its analytical value"}, {year:"2011 C", marks:"5", q:"Estimate the value of π using Monte Carlo Method"}],
   answer:`<h4>Answer</h4>
<p>Given circle: x² + y² = 16 (radius r = 4)</p>
<p>Enclosing square: [-4, 4] × [-4, 4], side = 8</p>
<p><strong>Area of circle</strong> = πr² = 16π</p>
<p><strong>Area of square</strong> = 8² = 64</p>
<p><strong>Ratio</strong> = 16π/64 = π/4</p>
<p>Therefore: <strong>π = 4 × (Points inside circle) / (Total points)</strong></p>

<p><strong>Simulation:</strong> Generate random points (x, y) where -4 ≤ x ≤ 4, -4 ≤ y ≤ 4</p>
<p>Suppose we generate 10 random points:</p>
<table>
<tr><th>Point</th><th>x</th><th>y</th><th>x²+y²</th><th>Inside? (≤16)</th></tr>
<tr><td>1</td><td>1.2</td><td>3.5</td><td>13.69</td><td>Yes</td></tr>
<tr><td>2</td><td>-3.8</td><td>2.1</td><td>18.85</td><td>No</td></tr>
<tr><td>3</td><td>2.0</td><td>-1.5</td><td>6.25</td><td>Yes</td></tr>
<tr><td>4</td><td>-0.5</td><td>3.9</td><td>15.46</td><td>Yes</td></tr>
<tr><td>5</td><td>3.6</td><td>-1.8</td><td>16.20</td><td>No</td></tr>
<tr><td>6</td><td>-2.3</td><td>-2.7</td><td>12.58</td><td>Yes</td></tr>
<tr><td>7</td><td>0.8</td><td>1.2</td><td>2.08</td><td>Yes</td></tr>
<tr><td>8</td><td>-3.5</td><td>3.0</td><td>21.25</td><td>No</td></tr>
<tr><td>9</td><td>1.5</td><td>-3.0</td><td>11.25</td><td>Yes</td></tr>
<tr><td>10</td><td>-1.0</td><td>2.5</td><td>7.25</td><td>Yes</td></tr>
</table>
<p>Points inside = 7, Total = 10</p>
<p><strong>π ≈ 4 × 7/10 = 2.8</strong></p>
<p><strong>Error = |2.8 - 3.14159| = 0.34159</strong></p>
<p><em>Note: With more points (N→∞), the estimate converges to actual π.</em></p>`},
  {year:"2019 F", marks:"5", repeats:4, q:"Discuss the basic philosophy of Monte-Carlo simulation.", occ:[{year:"2019 F", marks:"5", q:"Discuss the basic philosophy of Monte:--Carlo simulation"}, {year:"2025 M", marks:"2", q:"What is the purpose of the Monte Carlo method?"}, {year:"2011 C", marks:"5+5", q:"Explain the significance of Monte Carlo Method in simulation. Estimate the value of 1t(pi) using Monte Carlo Method"}, {year:"2011 C", marks:"5", q:"Explain the significance of Monte Carlo Method in simulation"}],
   variants:[{year:"2025 M", marks:"2", q:"What is the purpose of the Monte Carlo method?", answer:`<h4>Answer</h4>
<p>The purpose of the Monte Carlo method is to use <strong>random sampling</strong> to obtain numerical solutions to problems that may be too complex for analytical solutions. It converts deterministic problems into probabilistic ones by using random numbers.</p>
<p><strong>Key purposes:</strong></p>
<ul>
<li>Estimate definite integrals numerically</li>
<li>Compute mathematical constants (like π)</li>
<li>Solve complex optimization problems</li>
<li>Perform risk analysis and uncertainty quantification</li>
</ul>`}],
   answer:`<h4>Answer</h4>
<p>The basic philosophy of Monte Carlo simulation is to use <strong>randomness as a computational tool</strong> to solve deterministic problems. Developed in the 1940s by John Von Neumann during the Manhattan Project.</p>
<p><strong>Philosophy:</strong> Instead of solving a problem analytically (which may be impossible for complex problems), we:</p>
<ol>
<li><strong>Define the domain</strong> of possible inputs</li>
<li><strong>Generate random inputs</strong> from probability distributions over the domain</li>
<li><strong>Perform deterministic computation</strong> on each random input</li>
<li><strong>Aggregate results</strong> — the average converges to the true answer as N→∞</li>
</ol>
<p><strong>Key insight:</strong> By the Law of Large Numbers, the average of many random samples converges to the expected value. So we can approximate deterministic quantities using random experiments.</p>
<p><strong>Example:</strong> To find π, we randomly throw darts at a square containing a circle. The ratio of darts inside the circle to total darts approximates π/4.</p>`},
  {year:"2025 M", marks:"4", repeats:3, q:"Compare stochastic simulation vs. Monte Carlo method.", occ:[{year:"2014 F", marks:"5", q:"Explain the concept of Monte-Carlo simulation over stochastic simulation"}, {year:"2014 F", marks:"5", q:"Explain the concept of Monte-Carlo simulation over stochastic simulation"}],
   answer:`<h4>Answer</h4>
<table>
<tr><th>Feature</th><th>Monte Carlo Method</th><th>Stochastic Simulation</th></tr>
<tr><td><strong>Nature</strong></td><td>Uses random numbers to solve deterministic problems</td><td>Models systems with inherent randomness</td></tr>
<tr><td><strong>Purpose</strong></td><td>Numerical estimation of mathematical quantities</td><td>Study system behavior over time</td></tr>
<tr><td><strong>Time element</strong></td><td>Typically no time component</td><td>Evolves over simulated time</td></tr>
<tr><td><strong>Examples</strong></td><td>Computing π, evaluating integrals</td><td>Bank queuing, manufacturing process</td></tr>
<tr><td><strong>Randomness role</strong></td><td>Tool for computation</td><td>Inherent part of the system</td></tr>
<tr><td><strong>System model</strong></td><td>No system model needed</td><td>Requires detailed system model</td></tr>
<tr><td><strong>Output</strong></td><td>Single numerical estimate</td><td>Time-series of system states</td></tr>
</table>`},
  {year:"2019 F", marks:"10", repeats:1, q:"A vegetable shopkeeper is trying to determine how much green vegetable he has to purchase. No. of customers: 8(0.35), 10(0.30), 12(0.25), 14(0.10). Kg ordered: 1(0.2), 2(0.4), 3(0.3), 4(0.1). Simulate for 5 days.", occ:[{year:"2019 F", marks:"10", q:"Vegetable shopkeeper simulation: Determine how much green vegetable to purchase. Probability distribution for customers (8,10,12,14) and kg ordered (1,2,3,4) given. Vegetable sells Rs.50/kg, unsold at half price. Simulate for 5 days"}],
   answer:`<h4>Answer</h4>
<p><strong>Step 1: Assign random number ranges for customers/day</strong></p>
<table>
<tr><th>Customers/Day</th><th>Probability</th><th>Cumulative</th><th>Random # Range</th></tr>
<tr><td>8</td><td>0.35</td><td>0.35</td><td>00-34</td></tr>
<tr><td>10</td><td>0.30</td><td>0.65</td><td>35-64</td></tr>
<tr><td>12</td><td>0.25</td><td>0.90</td><td>65-89</td></tr>
<tr><td>14</td><td>0.10</td><td>1.00</td><td>90-99</td></tr>
</table>

<p><strong>Step 2: Assign random number ranges for kg/customer</strong></p>
<table>
<tr><th>Kg Ordered</th><th>Probability</th><th>Cumulative</th><th>Random # Range</th></tr>
<tr><td>1</td><td>0.2</td><td>0.2</td><td>00-19</td></tr>
<tr><td>2</td><td>0.4</td><td>0.6</td><td>20-59</td></tr>
<tr><td>3</td><td>0.3</td><td>0.9</td><td>60-89</td></tr>
<tr><td>4</td><td>0.1</td><td>1.0</td><td>90-99</td></tr>
</table>

<p><strong>Step 3: Simulate 5 days</strong> (using sample random numbers)</p>
<table>
<tr><th>Day</th><th>RN</th><th>Customers</th><th>Avg Kg/Customer</th><th>Total Demand (Kg)</th></tr>
<tr><td>1</td><td>24</td><td>8</td><td>2.3 (E[X]=1×0.2+2×0.4+3×0.3+4×0.1=2.3)</td><td>8 × 2.3 = 18.4</td></tr>
<tr><td>2</td><td>61</td><td>10</td><td>2.3</td><td>10 × 2.3 = 23.0</td></tr>
<tr><td>3</td><td>43</td><td>10</td><td>2.3</td><td>10 × 2.3 = 23.0</td></tr>
<tr><td>4</td><td>78</td><td>12</td><td>2.3</td><td>12 × 2.3 = 27.6</td></tr>
<tr><td>5</td><td>92</td><td>14</td><td>2.3</td><td>14 × 2.3 = 32.2</td></tr>
</table>
<p><strong>Average daily demand = (18.4+23+23+27.6+32.2)/5 = 124.2/5 = 24.84 kg</strong></p>
<p>The shopkeeper should purchase approximately <strong>25 kg</strong> of vegetables per day.</p>
<p><em>Note: In a more detailed simulation, we would generate individual random numbers for EACH customer's order. The expected kg per customer is E[X] = 1(0.2) + 2(0.4) + 3(0.3) + 4(0.1) = 2.3 kg.</em></p>`},
  {year:"2012 C", marks:"5", repeats:1, q:"Solve ∫₁ᵉ dx using Monte Carlo Method",
   answer:`<h4>Answer</h4>

<p><strong>Note on the paper:</strong> as printed the question reads &#8747;&#8321;&#7503; dx with the integrand missing. The two integrals that appear with the limits 1 and e in this syllabus are &#8747;&#8321;&#7503; (1/x) dx and &#8747;&#8321;&#7503; ln x dx, and <strong>both equal exactly 1</strong>. The procedure below is the same for any f(x), so it can be applied whatever the paper intended; &#8747;&#8321;&#7503; (1/x) dx is worked out in full because its exact value is known, which is what lets us report the error.</p>

<div class="worked">

<div class="worked-head"><span>Monte Carlo estimate of &#8747;&#8321;&#7503; (1/x) dx — the sample-mean method</span><span class="meta">N = 10</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p37">n2 p37</button></p>

<div class="worked-givens">

<div><span>a</span><b>1</b></div>

<div><span>b</span><b>e = 2.718282</b></div>

<div><span>f(x)</span><b>1 / x</b></div>

<div><span>N</span><b>10</b></div>

</div>

<ol class="worked-steps">

<li><span class="worked-calc">Exact value by calculus:

&#8747;&#8321;&#7503; (1/x) dx = [ ln x ]&#8321;&#7503; = ln e &#8722; ln 1 = 1 &#8722; 0 = 1</span><span class="worked-note">Always obtain the exact value first — the error cannot be reported without it.</span></li>

<li><span class="worked-calc">Sample-mean (crude Monte Carlo) estimator:

I &#8776; (b &#8722; a) &#215; (1/N) &#931; f(x&#7522;),   where x&#7522; = a + (b &#8722; a) R&#7522;

b &#8722; a = e &#8722; 1 = 1.718282

x&#7522; = 1 + 1.718282 R&#7522;</span><span class="worked-note">The width in the first formula is the point of the method: the average height times the base gives the area.</span></li>

<li><span class="worked-calc">Ten uniform random numbers and the corresponding values of f(x) = 1/x:</span>

<table>

<tr><th>i</th><th>R&#7522;</th><th>x&#7522; = 1 + 1.718282 R&#7522;</th><th>f(x&#7522;) = 1/x&#7522;</th></tr>

<tr><td>1</td><td>0.12</td><td>1.2062</td><td>0.8291</td></tr>

<tr><td>2</td><td>0.34</td><td>1.5842</td><td>0.6312</td></tr>

<tr><td>3</td><td>0.56</td><td>1.9622</td><td>0.5096</td></tr>

<tr><td>4</td><td>0.78</td><td>2.3403</td><td>0.4273</td></tr>

<tr><td>5</td><td>0.91</td><td>2.5636</td><td>0.3901</td></tr>

<tr><td>6</td><td>0.23</td><td>1.3952</td><td>0.7167</td></tr>

<tr><td>7</td><td>0.45</td><td>1.7732</td><td>0.5639</td></tr>

<tr><td>8</td><td>0.67</td><td>2.1512</td><td>0.4648</td></tr>

<tr><td>9</td><td>0.89</td><td>2.5293</td><td>0.3954</td></tr>

<tr><td>10</td><td>0.05</td><td>1.0859</td><td>0.9209</td></tr>

</table></li>

<li><span class="worked-calc">&#931; f(x&#7522;) = 5.8491

mean f(x) = 5.8491 / 10 = 0.58491

I &#8776; (e &#8722; 1) &#215; 0.58491 = 1.718282 &#215; 0.58491 = 1.0050</span></li>

<li><span class="worked-calc">Error = |1.0050 &#8722; 1| = 0.0050 &#8776; <strong>0.50 %</strong></span><span class="worked-note">The estimate is close because these ten points happened to spread evenly over [1, e].</span></li>

</ol>

<p class="worked-result">&#8747;&#8321;&#7503; (1/x) dx &#8776; <strong>1.0050</strong>  (exact 1) &nbsp;·&nbsp; error 0.0050 = 0.50 %</p>

</div>

<p><strong>Standard error and confidence interval for full marks.</strong> Deviations (f(x&#7522;) &#8722; 0.58491) give &#931;(f &#8722; mean)&#178; = 0.31126, so s&#178; = 0.31126/9 = 0.034585 and s = 0.18597. The standard error of the estimator is (b &#8722; a)&#183;s/&#8730;N = 1.718282 &#215; 0.18597/3.16228 = <strong>0.1011</strong>, so the 95 % confidence interval is 1.0050 &#177; 1.96 &#215; 0.1011 = (&#8722;0.193, 2.203). It contains 1, which is all a ten-point estimate can honestly claim.</p>

<p><strong>Method, in six lines:</strong> (1) get the exact value if you can; (2) generate N uniform random numbers; (3) map each into [a, b] as x&#7522; = a + (b&#8722;a)R&#7522;; (4) evaluate f at every point; (5) multiply the mean of those values by the width (b &#8722; a); (6) quote the estimate with its error and confidence interval. Accuracy improves as 1/&#8730;N — four times the points halves the error.</p>`},
  {year:"2011 F", marks:"5", repeats:1, q:"Calculate ∫₁⁴ (x+4)³dx using Monte Carlo simulation. Calculate error.",
   answer:`<h4>Answer</h4>
<p><strong>Actual value:</strong> ∫₁⁴ (x+4)³ dx = [(x+4)⁴/4]₁⁴ = (8⁴ - 5⁴)/4 = (4096 - 625)/4 = <strong>867.75</strong></p>
<p><strong>Monte Carlo estimation:</strong></p>
<p>Formula: I ≈ (b-a)/N × Σf(xᵢ) where a=1, b=4, f(x)=(x+4)³</p>
<p>Generate 5 random numbers Rᵢ in [0,1]: 0.82, 0.15, 0.63, 0.45, 0.91</p>
<p>Transform to [1,4]: xᵢ = 1 + 3×Rᵢ</p>
<table>
<tr><th>i</th><th>Rᵢ</th><th>xᵢ = 1+3Rᵢ</th><th>f(xᵢ) = (xᵢ+4)³</th></tr>
<tr><td>1</td><td>0.82</td><td>3.46</td><td>(7.46)³ = 415.16</td></tr>
<tr><td>2</td><td>0.15</td><td>1.45</td><td>(5.45)³ = 161.88</td></tr>
<tr><td>3</td><td>0.63</td><td>2.89</td><td>(6.89)³ = 327.08</td></tr>
<tr><td>4</td><td>0.45</td><td>2.35</td><td>(6.35)³ = 256.05</td></tr>
<tr><td>5</td><td>0.91</td><td>3.73</td><td>(7.73)³ = 461.89</td></tr>
</table>
<p>Σf(xᵢ) = 415.16 + 161.88 + 327.08 + 256.05 + 461.89 = 1622.06</p>
<p><strong>I ≈ (4-1)/5 × 1622.06 = 3/5 × 1622.06 = 973.24</strong></p>
<p><strong>Error = |973.24 - 867.75| = 105.49</strong></p>
<p><em>With more random samples, the error would decrease (error ∝ 1/√N).</em></p>`},
  {year:"2010 C", marks:"5", repeats:1, q:"Define normally distributed random number with example.",
   answer:`<h4>Answer</h4>
<p>A <strong>normally distributed random number</strong> is a random number that follows the normal (Gaussian) distribution with a bell-shaped probability density function. It is characterized by mean (μ) and standard deviation (σ).</p>
<div class="formula-box">f(x) = (1/σ√2π) × e^(-(x-μ)²/2σ²)</div>
<p><strong>Methods to generate:</strong></p>
<p><strong>1. Box-Muller Transform:</strong> Given R₁, R₂ ~ Uniform(0,1):</p>
<p>Z₁ = √(-2 ln R₁) × cos(2πR₂) → Standard Normal N(0,1)</p>
<p><strong>Example:</strong> R₁ = 0.5, R₂ = 0.3</p>
<p>Z₁ = √(-2 × ln(0.5)) × cos(2π × 0.3) = √(1.386) × cos(1.885) = 1.177 × (-0.309) = <strong>-0.364</strong></p>
<p>For normal with μ=100, σ=15: X = 100 + 15×(-0.364) = <strong>94.54</strong></p>
<p><strong>2. Central Limit Theorem:</strong> Z = (ΣR₁₂) - 6, where sum of 12 uniform numbers ≈ N(6,1)</p>`},
  {year:"2010 C", marks:"5", repeats:1, q:"Find the value of ∫₀^(π/2) cos x dx using Monte-Carlo Method", occ:[{year:"2015 F", marks:"5", q:"Calculate ∫₀^(π/2) cos x dx using Monte Carlo simulation"}],
   answer:`<h4>Answer</h4>

<p>Here f(x) = cos x on [0, &#960;/2]. The exact value is &#8747;&#8320;^(&#960;/2) cos x dx = [sin x]&#8320;^(&#960;/2) = 1 &#8722; 0 = 1, so this is a clean check of the Monte Carlo result.</p>

<div class="worked">

<div class="worked-head"><span>Monte Carlo estimate of &#8747;&#8320;^(&#960;/2) cos x dx — sample-mean method</span><span class="meta">N = 10</span></div>

<div class="worked-givens">

<div><span>a</span><b>0</b></div>

<div><span>b</span><b>&#960;/2 = 1.570796</b></div>

<div><span>f(x)</span><b>cos x</b></div>

<div><span>N</span><b>10</b></div>

</div>

<ol class="worked-steps">

<li><span class="worked-calc">Exact value:

&#8747;&#8320;^(&#960;/2) cos x dx = [sin x]&#8320;^(&#960;/2) = sin(&#960;/2) &#8722; sin 0 = 1</span></li>

<li><span class="worked-calc">Estimator:

I &#8776; (b &#8722; a) &#215; (1/N) &#931; cos(x&#7522;),   x&#7522; = (&#960;/2) R&#7522; = 1.570796 R&#7522;</span><span class="worked-note">a = 0, so the mapping is just a scaling of each random number.</span></li>

<li><span class="worked-calc">Ten random numbers, the mapped x&#7522; (radians, with degrees in brackets) and cos x&#7522;:</span>

<table>

<tr><th>i</th><th>R&#7522;</th><th>x&#7522; = 1.570796 R&#7522;</th><th>x&#7522; in degrees</th><th>cos x&#7522;</th></tr>

<tr><td>1</td><td>0.05</td><td>0.0785</td><td>4.5&#176;</td><td>0.9969</td></tr>

<tr><td>2</td><td>0.15</td><td>0.2356</td><td>13.5&#176;</td><td>0.9724</td></tr>

<tr><td>3</td><td>0.25</td><td>0.3927</td><td>22.5&#176;</td><td>0.9239</td></tr>

<tr><td>4</td><td>0.35</td><td>0.5498</td><td>31.5&#176;</td><td>0.8526</td></tr>

<tr><td>5</td><td>0.45</td><td>0.7069</td><td>40.5&#176;</td><td>0.7604</td></tr>

<tr><td>6</td><td>0.55</td><td>0.8639</td><td>49.5&#176;</td><td>0.6494</td></tr>

<tr><td>7</td><td>0.65</td><td>1.0210</td><td>58.5&#176;</td><td>0.5225</td></tr>

<tr><td>8</td><td>0.75</td><td>1.1781</td><td>67.5&#176;</td><td>0.3827</td></tr>

<tr><td>9</td><td>0.85</td><td>1.3352</td><td>76.5&#176;</td><td>0.2334</td></tr>

<tr><td>10</td><td>0.95</td><td>1.4923</td><td>85.5&#176;</td><td>0.0785</td></tr>

</table><span class="worked-note">Convert the radians to degrees first if you are using a calculator in degree mode — a mix-up here is the commonest source of a wrong answer in this question.</span></li>

<li><span class="worked-calc">&#931; cos x&#7522; = 6.3727

mean = 6.3727 / 10 = 0.63727

I &#8776; 1.570796 &#215; 0.63727 = 1.0010</span></li>

<li><span class="worked-calc">Error = |1.0010 &#8722; 1| = 0.0010 &#8776; <strong>0.10 %</strong></span></li>

</ol>

<p class="worked-result">&#8747;&#8320;^(&#960;/2) cos x dx &#8776; <strong>1.0010</strong>  (exact 1) &nbsp;·&nbsp; error 0.0010 = 0.10 %</p>

</div>

<p><strong>Why the error is small here:</strong> cos x varies smoothly over the interval and the ten random numbers fell almost uniformly across it, so the sample mean of the heights is very close to the true mean height of the curve. The result is a <em>statistical</em> one — a different set of ten random numbers would give a slightly different value, which is exactly why the method is repeated with a larger N and reported with a confidence interval.</p>`}
]
};

;
/* ch3.js */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS[3] = {
learn: `
<h2>3.1 A Pure Pursuit Problem</h2>
<p>A <strong>pure pursuit problem</strong> is a scenario where a vehicle or robot follows a pre-defined path by constantly adjusting its direction to minimize the distance between itself and the target. The target is <em>not aware</em> of the pursuer (unlike "hot pursuit").</p>

<div class="example-box">
<h4>Classic Example: Fighter Aircraft Chasing Bomber</h4>
<p>A fighter aircraft sights an enemy bomber and flies directly towards it to catch up and destroy it. We must determine the course of attack and how long the fighter takes.</p>
</div>

<h3>Assumptions</h3>
<ol>
<li>Both pursuer and bomber fly in the <strong>same 2D plane</strong></li>
<li>The fighter speed is <strong>constant</strong></li>
<li>The target path is <strong>known</strong></li>
<li>Minimum distance to fire a missile = <strong>10 units</strong></li>
<li>If target is not caught within given time → target <strong>escapes</strong></li>
<li>Initial coordinates of fighter are known</li>
</ol>

<h3>Mathematical Formulation</h3>
<p>At time t=0: Fighter at (0, 50), Target on x-axis at (90, 0)</p>
<div class="formula-box">
d = √((x<sub>b</sub>(t) - x<sub>f</sub>(t))² + (y<sub>b</sub>(t) - y<sub>f</sub>(t))²)<br>
sin θ = (y<sub>b</sub>(t) - y<sub>f</sub>(t)) / d<br>
cos θ = (x<sub>b</sub>(t) - x<sub>f</sub>(t)) / d
</div>
<p><strong>Next position of fighter at time (t+1):</strong></p>
<div class="formula-box">
x<sub>f</sub>(t+1) = x<sub>f</sub>(t) + V<sub>p</sub> × cos θ<br>
y<sub>f</sub>(t+1) = y<sub>f</sub>(t) + V<sub>p</sub> × sin θ
</div>
<p>where V<sub>p</sub> = velocity of fighter. The angle must match the axis: cos θ is the fraction of the speed along <strong>x</strong> — it is (x<sub>b</sub> − x<sub>f</sub>)/d — and sin θ is the fraction along <strong>y</strong>, (y<sub>b</sub> − y<sub>f</sub>)/d. Swapping the two makes the fighter fly away from the bomber, which is the classic mistake in this question.</p>

<div class="worked">
<div class="worked-head"><span>Pure pursuit — one time step, from the initial conditions given above</span><span class="meta">fighter (0, 50) · bomber (90, 0)</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n1p22">n1 p22</button></p>
<div class="worked-givens">
<div><span>Fighter</span><b>(x<sub>f</sub>, y<sub>f</sub>) = (0, 50)</b></div>
<div><span>Bomber</span><b>(x<sub>b</sub>, y<sub>b</sub>) = (90, 0)</b></div>
<div><span>Stop rule</span><b>hit if d ≤ 10 units</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">d = √[(x<sub>b</sub> − x<sub>f</sub>)² + (y<sub>b</sub> − y<sub>f</sub>)²]
  = √[(90 − 0)² + (0 − 50)²] = √(8100 + 2500) = √10600 = 102.96 units</span><span class="worked-note">d &gt; 10, so the pursuit continues — the first line of every answer is the distance check.</span></li>
<li><span class="worked-calc">cos θ = (x<sub>b</sub> − x<sub>f</sub>)/d = 90/102.96  = 0.8742   (share of the speed along x)
sin θ = (y<sub>b</sub> − y<sub>f</sub>)/d = −50/102.96 = −0.4856  (share along y)</span></li>
<li><span class="worked-calc">x<sub>f</sub>(t+1) = 0   + V<sub>p</sub> × 0.8742  = +0.8742 V<sub>p</sub>
y<sub>f</sub>(t+1) = 50 + V<sub>p</sub> × (−0.4856) = 50 − 0.4856 V<sub>p</sub></span><span class="worked-note">With V<sub>p</sub> = 20 units per step this is (17.48, 40.29) — substitute the speed your question gives.</span></li>
<li><span class="worked-calc">New distance: √[(90 − 0.8742V<sub>p</sub>)² + (0 − (50 − 0.4856V<sub>p</sub>))²]</span><span class="worked-note">Recompute d each step; repeat until d ≤ 10 (hit) or the allowed time runs out (escape). This is the whole simulation loop.</span></li>
</ol>
<div class="worked-result"><span>d = 102.96 units, still closing</span><b>cos θ = 0.8742 · sin θ = −0.4856</b></div>
</div>

<h3>Algorithm</h3>
<ul>
<li>If distance ≤ <strong>10 units</strong> → <strong>bomber is shot down</strong></li>
<li>If the fighter has not closed to 10 units within the time allowed → <strong>bomber escapes</strong></li>
<li>Otherwise → recalculate θ from the new positions and take another step</li>
</ul>
<p>If the target flies along a straight line, the problem can be solved <strong>analytically</strong>. If the path is curved, <strong>simulation</strong> is needed.</p>

<h2>3.2 Continuous System Models</h2>
<p><strong>Continuous systems</strong> are those where system variables change continuously according to time. Quantities like water level, pressure, temperature, and flow rate are simulated by mathematical models through <strong>differential equations</strong>.</p>

<h3>Advantages of Differential Equations for Continuous Simulation</h3>
<ol>
<li><strong>Dynamic Modeling:</strong> Can model how quantities change with respect to time/space (temperature, population growth, circuits)</li>
<li><strong>Continuity:</strong> Track quantities that change continuously (liquid flow, heat distribution)</li>
<li><strong>Predictive Power:</strong> Once the differential equation is known, future behavior can be predicted</li>
<li><strong>Broad Application:</strong> Engineering, physics, biology, economics</li>
</ol>

<h2>3.3 Analog Computer</h2>
<p>An analog computer processes <strong>continuous data/signals</strong> using physical components such as electrical, mechanical, or hydraulic components.</p>
<p><strong>Examples:</strong> OPAM (Operational Amplifier), Mechanical Integrators, Abacus, Analog Speedometer</p>
<h3>Features</h3>
<ul>
<li>Non-programmable</li>
<li>Highly accurate but not highly precise</li>
<li>Real-time processing/simulation</li>
<li>Uses continuous signals (voltage or current)</li>
</ul>

<h3>Analog vs Digital vs Hybrid</h3>
<p>A continuous system can be simulated three ways. The exam asks for this comparison by name, so keep the three columns straight:</p>
<table class="comparison-table">
<tr><th>Feature</th><th>Analog</th><th>Digital</th><th>Hybrid</th></tr>
<tr><td><strong>Built from</strong></td><td>Physical components — adder, integrator, op-amp, potentiometer</td><td>A digital computer + simulation software</td><td>An analog computer with a digital computer attached</td></tr>
<tr><td><strong>Data handled</strong></td><td>Continuous signals (voltage or current)</td><td>Discrete numbers</td><td>Both — continuous signals <em>and</em> discrete numbers</td></tr>
<tr><td><strong>Programmable</strong></td><td>No — the wiring is the program</td><td>Yes — the model is software</td><td>Partly — the digital half is programmed</td></tr>
<tr><td><strong>Accuracy / precision</strong></td><td>Highly accurate, not highly precise</td><td>Highly precise; accuracy limited by round-off</td><td>Analog accuracy on the continuous part, digital precision on the rest</td></tr>
<tr><td><strong>Real-time</strong></td><td>Yes — it runs at real speed</td><td>Not inherently</td><td>Yes, if the digital half keeps up</td></tr>
<tr><td><strong>Interface</strong></td><td>—</td><td>—</td><td>Needs high-speed <strong>DAC</strong> and <strong>ADC</strong></td></tr>
<tr><td><strong>Examples</strong></td><td>Abacus, analog speedometer, mechanical integrator</td><td>GPSS, SIMSCRIPT, CSSL packages</td><td>Artificial-satellite simulation (continuous motion + digital control)</td></tr>
</table>

<h2>3.4 Analog Methods — Components</h2>
<p>The various components used in analog computers to simulate continuous systems:</p>
<table class="comparison-table">
<tr><th>Component</th><th>Symbol</th><th>Function</th></tr>
<tr><td><strong>Summer (Adder)</strong></td><td>Σ</td><td>Adds multiple input signals</td></tr>
<tr><td><strong>Integrator</strong></td><td>∫</td><td>Integrates signal over time</td></tr>
<tr><td><strong>Scale Factor</strong></td><td>K</td><td>Multiplies signal by a constant</td></tr>
<tr><td><strong>Inverter</strong></td><td>-1</td><td>Reverses the sign of signal</td></tr>
</table>

<h3>Automobile Suspension System</h3>
<p>A key component connecting wheels to the vehicle body, absorbing shock on rough surfaces.</p>
<div class="formula-box">MẌ + DẊ + Kx = Kf(t)</div>
<p>where M = mass, D = damping coefficient, K = spring constant, f(t) = force, x = displacement</p>
<p>Rearranging: <strong>MẌ = Kf(t) - DẊ - Kx</strong></p>
<p><strong>Block diagram:</strong> 3 variables are added with a summer to produce MẌ → scale by 1/M to get Ẍ → integrator gives Ẋ → inverter gives -Ẋ → integrator gives -x → inverter gives x.</p>

<figure class="figure-wrap">

<svg class="figure wide" viewBox="0 0 900 342" role="img" aria-label="Analog-computer block diagram of the automobile suspension equation M X double dot plus D X dot plus K x equals K f of t. A summer labelled K f of t minus D X dot minus K x produces M X double dot, which is scaled by one over M to give X double dot; an integrator gives X dot, an inverter gives minus X dot, a second integrator gives minus x, and a second inverter gives x. Dashed feedback lines carry the damping term from X dot and the spring term from x back into the summer.">

<defs><marker id="fg3c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker><marker id="fg3d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head acc"/></marker></defs>

<text class="fig-t sm start" x="20" y="24">Analog wiring of  MẌ + DẊ + Kx = K f(t)</text>

<rect class="fig-node pri" x="20" y="96" width="170" height="76" rx="10"/>
<text class="fig-t sm start" x="34" y="118">Σ</text>
<text class="fig-t mono" x="110" y="132">K f(t) − D Ẋ − K x</text>
<text class="fig-t sm" x="110" y="156">summer</text>

<path class="fig-edge" d="M190,134 H218" marker-end="url(#fg3c)"/>
<text class="fig-t mono sm" x="206" y="152">MẌ</text>
<rect class="fig-node" x="222" y="96" width="92" height="76" rx="10"/>
<text class="fig-t mono" x="268" y="146">× 1/M</text>

<path class="fig-edge" d="M314,134 H342" marker-end="url(#fg3c)"/>
<text class="fig-t mono sm" x="330" y="152">Ẍ</text>
<rect class="fig-node sec" x="346" y="96" width="92" height="76" rx="10"/>
<text class="fig-t" x="392" y="140">∫ dt</text>
<text class="fig-t sm" x="392" y="160">integrator</text>

<path class="fig-edge" d="M438,134 H466" marker-end="url(#fg3c)"/>
<text class="fig-t mono sm" x="454" y="152">Ẋ</text>
<rect class="fig-node" x="470" y="96" width="92" height="76" rx="10"/>
<text class="fig-t mono" x="516" y="146">× (−1)</text>

<path class="fig-edge" d="M562,134 H590" marker-end="url(#fg3c)"/>
<text class="fig-t mono sm" x="578" y="152">−Ẋ</text>
<rect class="fig-node sec" x="594" y="96" width="92" height="76" rx="10"/>
<text class="fig-t" x="640" y="140">∫ dt</text>
<text class="fig-t sm" x="640" y="160">integrator</text>

<path class="fig-edge" d="M686,134 H714" marker-end="url(#fg3c)"/>
<text class="fig-t mono sm" x="702" y="152">−x</text>
<rect class="fig-node" x="718" y="96" width="92" height="76" rx="10"/>
<text class="fig-t mono" x="764" y="146">× (−1)</text>

<path class="fig-edge" d="M810,134 H838" marker-end="url(#fg3c)"/>
<circle class="fig-dot" cx="838" cy="134" r="3.5"/>
<text class="fig-t start" x="850" y="140">x(t)</text>

<path class="fig-edge acc" d="M454,138 V52 H120 V92" marker-end="url(#fg3d)"/>
<text class="fig-t sm acc" x="287" y="44">damping D</text>
<path class="fig-edge acc" d="M838,138 V300 H120 V176" marker-end="url(#fg3d)"/>
<text class="fig-t sm acc" x="500" y="290">spring K</text>

</svg>

<figcaption>Fig 3.1 — The suspension equation wired as an analog computer. Read the solid path left to right; the two dashed lines are the feedback terms the summer needs, tapped from Ẋ and from x. Each integrator inverts, so the signal alternates between normal and negated on alternate blocks — that is the sign bookkeeping the block-diagram question is really testing.</figcaption>

</figure>

<h3>Computer Model of Liver</h3>
<p>Thyroxine enters blood → carried to liver → liver converts to iodine → iodine absorbed by bile</p>
<div class="formula-box">
Ẋ₁ = K₂₁X₂ - K₁₂X₁<br>
Ẋ₂ = K₁₂X₁ - (K₂₁ + K₂₃)X₂<br>
Ẋ₃ = K₂₃X₂
</div>
<p>3 integrators are used, each solving one differential equation. Necessary scaling is also applied.</p>

<h2>3.5 Hybrid Simulation</h2>
<p>When a system is <strong>neither purely continuous nor purely discrete</strong>, we need both analog and digital computers. A hybrid computer exhibits features of both.</p>
<div class="concept-box warn">
<h4>Key Challenge</h4>
<p>Hybrid simulation requires high-speed <strong>DAC</strong> (Digital to Analog Converter) and <strong>ADC</strong> (Analog to Digital Converter).</p>
</div>
<p><strong>Example:</strong> An artificial satellite follows equations of motion (continuous) but also requires digital signal processing.</p>

<h2>3.6 Feedback Systems</h2>
<p>Systems in which the <strong>output is sampled and fed back to the input</strong>.</p>

<figure class="figure-wrap">

<svg class="figure wide" viewBox="0 0 700 262" role="img" aria-label="Block diagram of a negative feedback control loop: the input r of t is compared with the fed-back output at a summing junction, the difference or error drives the process G of s to produce the output c of t, and a sensor H of s samples the output and returns it to the summing junction with a minus sign.">

<defs><marker id="fg3b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>

<text class="fig-t sm start" x="20" y="24">Negative feedback — the output is sampled and compared with the input</text>

<text class="fig-t start" x="10" y="116">r(t)</text>
<path class="fig-edge" d="M48,110 H94" marker-end="url(#fg3b)"/>
<circle class="fig-node" cx="120" cy="110" r="22"/>
<text class="fig-t sm" x="92" y="96">+</text>
<text class="fig-t sm" x="100" y="154">−</text>
<path class="fig-edge pri" d="M142,110 H218" marker-end="url(#fg3b)"/>
<text class="fig-t sm" x="180" y="100">e(t)</text>
<rect class="fig-node pri" x="222" y="76" width="210" height="68" rx="10"/>
<text class="fig-t" x="327" y="104">Process G(s)</text>
<text class="fig-t sm" x="327" y="126">furnace / servo / plant</text>
<path class="fig-edge" d="M432,110 H514" marker-end="url(#fg3b)"/>
<circle class="fig-dot" cx="520" cy="110" r="3.5"/>
<path class="fig-edge" d="M520,110 H596" marker-end="url(#fg3b)"/>
<text class="fig-t start" x="604" y="116">c(t)</text>
<path class="fig-edge pri" d="M520,110 V212 H398" marker-end="url(#fg3b)"/>
<rect class="fig-node sec" x="222" y="188" width="170" height="48" rx="10"/>
<text class="fig-t" x="307" y="217">Sensor H(s)</text>
<path class="fig-edge pri" d="M222,212 H120 V136" marker-end="url(#fg3b)"/>
<text class="fig-t sm acc" x="168" y="202">feedback</text>

</svg>

<figcaption>Fig 3.2 — Negative feedback. The summing junction takes r(t) <strong>plus</strong> the sampled output and the loop closes with a minus sign at the inverting input, so a rise in the output reduces the error. Reverse that sign and you have positive feedback — the version that oscillates or runs away.</figcaption>

</figure>
<div class="example-box">
<h4>Example: Home Heating System</h4>
<p>A thermostat-controlled furnace: The furnace heats the room (output = room temperature). The thermostat measures temperature and turns furnace ON/OFF based on whether temperature is below/above the setting.</p>
</div>

<h3>Types of Feedback</h3>
<table class="comparison-table">
<tr><th>Feature</th><th>Positive Feedback</th><th>Negative Feedback</th></tr>
<tr><td><strong>Phase</strong></td><td>In phase with original input</td><td>Out of phase with original input</td></tr>
<tr><td><strong>Effect</strong></td><td>Increases system gain</td><td>Decreases system gain</td></tr>
<tr><td><strong>OPAM terminal</strong></td><td>Output fed to non-inverting terminal</td><td>Output fed to inverting terminal</td></tr>
<tr><td><strong>Stability</strong></td><td>Can make system unstable</td><td>Stabilizes the system</td></tr>
<tr><td><strong>Example</strong></td><td>Oscillator circuits, microphone squealing</td><td>Thermostat, cruise control</td></tr>
</table>

<h2>3.7 Differential & Partial Differential Equations</h2>
<p><strong>Ordinary Differential Equation (ODE):</strong> Contains derivatives of dependent variable with respect to ONE independent variable.</p>
<div class="formula-box">MẌ + DẊ + Kx = Kf(t) (Second-order ODE)</div>
<p><strong>Partial Differential Equation (PDE):</strong> Contains derivatives with respect to MORE THAN ONE independent variable.</p>
<div class="formula-box">∂²u/∂x² + ∂²u/∂y² = 0 (Laplace equation)</div>
<h3>Engineering Uses</h3>
<ul>
<li>Most physical & chemical processes involve rate of change → requires differential equations</li>
<li>Used to understand general effects of growth rate/trends</li>
<li>Heat conduction, fluid dynamics, electromagnetic fields, structural mechanics</li>
</ul>
`,

quiz: [
  {q:"In pure pursuit, the target is:", options:["Aware of pursuer","Not aware of pursuer","Stationary","Moving randomly"], answer:1, explanation:"In pure pursuit, the target is NOT aware of the pursuer (unlike 'hot pursuit' where the target knows)."},
  {q:"If the fighter-bomber distance falls to ≤ 10 units, what happens?", options:["Fighter escapes","Bomber escapes","Bomber is shot down","Both retreat"], answer:2, explanation:"10 units is the stated firing range — the fighter can launch its missile and the bomber is shot down. If it cannot close to 10 units within the time allowed, the bomber escapes."},
  {q:"Which component in analog computer reverses signal sign?", options:["Summer","Integrator","Scale factor","Inverter"], answer:3, explanation:"An inverter reverses the sign of the signal, multiplying by -1."},
  {q:"The automobile suspension equation is:", options:["MẌ + DẊ + Kx = Kf(t)","MẊ + Kx = f(t)","Ẍ = Kf(t)","MẌ = DẊ"], answer:0, explanation:"The suspension system is modeled by MẌ + DẊ + Kx = Kf(t) where M=mass, D=damping, K=spring constant."},
  {q:"How many integrators are used in the Computer Model of Liver?", options:["1","2","3","4"], answer:2, explanation:"3 integrators are used — each solving one of the three differential equations for blood (X₁), liver (X₂), and bile (X₃)."},
  {q:"Hybrid simulation requires:", options:["Only analog computers","Only digital computers","DAC and ADC converters","No special hardware"], answer:2, explanation:"Hybrid simulation needs high-speed DAC (Digital-to-Analog) and ADC (Analog-to-Digital) converters."},
  {q:"A thermostat-controlled heating system is an example of:", options:["Positive feedback","Negative feedback","No feedback","Open-loop system"], answer:1, explanation:"A thermostat uses negative feedback — it turns off the furnace when temperature exceeds the setpoint, stabilizing the system."},
  {q:"Positive feedback causes:", options:["System stability","Decreased gain","Increased gain","No effect"], answer:2, explanation:"Positive feedback increases the gain of the system rather than the gain without feedback."},
  {q:"∂²u/∂x² + ∂²u/∂y² = 0 is a:", options:["ODE","PDE","Algebraic equation","Integral equation"], answer:1, explanation:"This is a Partial Differential Equation (Laplace equation) because it has derivatives with respect to more than one independent variable (x and y)."},
  {q:"An analog computer is:", options:["Programmable","Non-programmable","Digital","Discrete"], answer:1, explanation:"Analog computers are non-programmable. They use physical components and continuous signals for real-time processing."}
],

past: [
  {year:"2019 F", marks:"6", repeats:5, q:"Explain feedback system with its application.", occ:[{year:"2014 F, 2012 C,, 2010 F, 2010 C", marks:"5", q:"Short Note: Feedback system"}, {year:"2015 F", marks:"5", q:"Explain feedback system with suitable example"}, {year:"2015 F", marks:"5", q:"Explain feedback system with suitable example"}, {year:"2011 F", marks:"4", q:"Explain feedback system and hybrid system with suitable example"}, {year:"2011 C", marks:"5+3+2", q:"What are the applications of feedback system? Explain computer model to represent it. Show GPSS block diagram"}],
   answer:`<h4>Answer</h4>
<p>A <strong>feedback system</strong> is one where the output is sampled and fed back to the input to control system behavior.</p>
<figure class="figure-wrap">
<svg class="figure wide" viewBox="0 0 700 262" role="img" aria-label="Block diagram of a negative feedback control loop: the input r of t is compared with the fed-back output at a summing junction, the difference or error drives the process G of s to produce the output c of t, and a sensor H of s samples the output and returns it to the summing junction with a minus sign.">
<defs><marker id="fg3e" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>
<text class="fig-t sm start" x="20" y="24">Negative feedback — the output is sampled and compared with the input</text>
<text class="fig-t start" x="10" y="116">r(t)</text>
<path class="fig-edge" d="M48,110 H94" marker-end="url(#fg3e)"/>
<circle class="fig-node" cx="120" cy="110" r="22"/>
<text class="fig-t sm" x="92" y="96">+</text>
<text class="fig-t sm" x="100" y="154">−</text>
<path class="fig-edge pri" d="M142,110 H218" marker-end="url(#fg3e)"/>
<text class="fig-t sm" x="180" y="100">e(t)</text>
<rect class="fig-node pri" x="222" y="76" width="210" height="68" rx="10"/>
<text class="fig-t" x="327" y="104">Process G(s)</text>
<text class="fig-t sm" x="327" y="126">furnace / servo / plant</text>
<path class="fig-edge" d="M432,110 H514" marker-end="url(#fg3e)"/>
<circle class="fig-dot" cx="520" cy="110" r="3.5"/>
<path class="fig-edge" d="M520,110 H596" marker-end="url(#fg3e)"/>
<text class="fig-t start" x="604" y="116">c(t)</text>
<path class="fig-edge pri" d="M520,110 V212 H398" marker-end="url(#fg3e)"/>
<rect class="fig-node sec" x="222" y="188" width="170" height="48" rx="10"/>
<text class="fig-t" x="307" y="217">Sensor H(s)</text>
<path class="fig-edge pri" d="M222,212 H120 V136" marker-end="url(#fg3e)"/>
<text class="fig-t sm acc" x="168" y="202">feedback</text>
</svg>
<figcaption>Fig 3.2 — Negative feedback. The summing junction takes r(t) <strong>plus</strong> the sampled output and the loop closes with a minus sign at the inverting input, so a rise in the output reduces the error. Reverse that sign and you have positive feedback — the version that oscillates or runs away. Draw this loop for <em>both</em> the home-heating and the autopilot example; only G(s) and H(s) change.</figcaption>
</figure>
<h4>Types</h4>
<p><strong>Positive Feedback:</strong> Output is in phase with input → increases system gain. Fed to non-inverting terminal of OPAM. Can make system unstable.</p>
<p><strong>Negative Feedback:</strong> Output is out of phase with input → decreases system gain. Fed to inverting terminal. Stabilizes the system.</p>
<h4>Application: Home Heating System</h4>
<p>A thermostat-controlled furnace is a <strong>negative feedback system</strong>:</p>
<ol>
<li>The furnace heats the room (output = room temperature)</li>
<li>Thermostat measures current temperature</li>
<li>If temperature < setpoint → furnace turns ON</li>
<li>If temperature > setpoint → furnace turns OFF</li>
<li>This creates a stable temperature around the setpoint</li>
</ol>
<h4>Application: Aircraft Autopilot</h4>
<p>Gyroscope detects difference between actual and desired heading → sends signal to move control surfaces → airframe steers toward desired heading. This is a negative feedback loop that keeps the aircraft on course.</p>`},
  {year:"2014 F", marks:"5", repeats:3, q:"Explain continuous system simulation with suitable example.", occ:[{year:"2019 F", marks:"5", q:"Explain the concept of continuous system simulation"}, {year:"2019 F", marks:"5", q:"Explain the concept of continuous system simulation"}, {year:"2011 F", marks:"5", q:"Short Note: Continuous Simulation"}],
   answer:`<h4>Answer</h4>
<p><strong>Continuous System Simulation</strong> involves modeling systems where variables change continuously over time using differential equations.</p>
<p><strong>Characteristics:</strong> Variables change smoothly, modeled by ODEs/PDEs, simulated using analog/digital/hybrid computers.</p>
<p><strong>Example — Automobile Suspension System:</strong></p>
<p>The suspension absorbs shock during vehicle movement on rough surfaces.</p>
<div class="formula-box">MẌ + DẊ + Kx = Kf(t)</div>
<p>where M = mass, D = damping coefficient, K = spring constant, x = displacement, f(t) = road surface force.</p>
<p><strong>Simulation using analog components:</strong></p>
<ol>
<li>Three signals (MẌ, DẊ, Kx) are added using a <strong>summer</strong></li>
<li>Output scaled by 1/M to produce Ẍ</li>
<li>Passed through <strong>integrator</strong> to get Ẋ</li>
<li>Through <strong>inverter</strong> to get -Ẋ</li>
<li>Through second <strong>integrator</strong> to get -x</li>
<li>Through <strong>inverter</strong> to get x</li>
</ol>`},
  {year:"2014 F", marks:"5", repeats:3, q:"Why are differential equations so important in simulation? Explain with example.", occ:[{year:"2012 C, 2010 C", marks:"5", q:"Explain the need of differential equation in simulation with an example"}, {year:"2015 F", marks:"5", q:"Short Note: Differential equation"}],
   answer:`<h4>Answer</h4>
<p>Differential equations are crucial in simulation because:</p>
<ol>
<li><strong>Dynamic Modeling:</strong> They model how quantities change with respect to time/space (temperature changes, population growth, circuit behavior)</li>
<li><strong>Continuity:</strong> Continuous systems like liquid flow and heat distribution involve quantities that change continuously — tracked by differential equations</li>
<li><strong>Predictive Power:</strong> Once the DE is known, it can be solved numerically or analytically to predict future behavior from initial conditions</li>
<li><strong>Broad Application:</strong> Used in engineering, physics, biology, economics — virtually every field</li>
</ol>
<p><strong>Example — Water Reservoir:</strong></p>
<div class="formula-box">dh(t)/dt = (Q<sub>in</sub>(t) - Q<sub>out</sub>(t)) / A(h(t))</div>
<p>where h(t) = water level at time t, Q<sub>in</sub> = inlet rate, Q<sub>out</sub> = outlet rate, A(h) = cross-sectional area at height h. This ODE lets us simulate and predict water levels over time.</p>
<p><strong>Example — Suspension System:</strong> MẌ + DẊ + Kx = Kf(t) describes the displacement of a vehicle over rough terrain, allowing engineers to optimize suspension parameters.</p>`},
  {year:"2025 M", marks:"4", repeats:2, q:"Describe the pure pursuit problem in continuous systems.", occ:[{year:"2012 C", marks:"5", q:"Explain pure pursuit problem"}, {year:"2010 F", marks:"6", q:"Discuss a pure pursuit problem with a suitable example"}],
   answer:`<h4>Answer</h4>
<p>The <strong>pure pursuit problem</strong> is a classic continuous system simulation where a pursuer (e.g., fighter aircraft) constantly adjusts its direction to fly directly toward a moving target (e.g., bomber).</p>
<p><strong>Setup:</strong> Fighter at (0, 50), Bomber on x-axis. Fighter always points toward bomber's current position.</p>
<p><strong>Assumptions:</strong> Same 2D plane, constant fighter speed, known target path, minimum firing distance = 10 units.</p>
<p><strong>Formulas:</strong></p>
<ul>
<li>Distance: d = √((x<sub>b</sub> - x<sub>f</sub>)² + (y<sub>b</sub> - y<sub>f</sub>)²)</li>
<li>sin θ = (y<sub>b</sub> - y<sub>f</sub>)/d, cos θ = (x<sub>b</sub> - x<sub>f</sub>)/d</li>
<li>x<sub>f</sub>(t+1) = x<sub>f</sub>(t) + V<sub>p</sub> × cos θ &nbsp;← cos θ is the x-component</li>
<li>y<sub>f</sub>(t+1) = y<sub>f</sub>(t) + V<sub>p</sub> × sin θ &nbsp;← sin θ is the y-component</li>
</ul>
<p>If d ≤ 10 units → bomber shot down. If the fighter cannot close to 10 units within the time allowed → bomber escapes. If target path is straight → analytical solution. If curved → simulation needed.</p>`},
  {year:"2025 M", marks:"8", repeats:1, q:"Compare analog vs. hybrid simulation methods, highlighting their use in solving differential equations.", occ:[{year:"2025 M", marks:"8", q:"Compare analog vs. hybrid simulation methods"}],
   answer:`<h4>Answer</h4>
<table>
<tr><th>Feature</th><th>Analog Simulation</th><th>Hybrid Simulation</th></tr>
<tr><td><strong>Nature</strong></td><td>Purely continuous signals</td><td>Combination of continuous + discrete</td></tr>
<tr><td><strong>Components</strong></td><td>Summer, Integrator, Inverter, Scale factor</td><td>Analog + Digital computer with DAC/ADC</td></tr>
<tr><td><strong>Programmability</strong></td><td>Non-programmable</td><td>Partially programmable (digital part)</td></tr>
<tr><td><strong>Processing</strong></td><td>Real-time continuous</td><td>Both real-time and stored-program</td></tr>
<tr><td><strong>Accuracy</strong></td><td>High accuracy, limited precision</td><td>Better precision (digital processing)</td></tr>
<tr><td><strong>Differential Equations</strong></td><td>Solved directly by physical components</td><td>Continuous part by analog, complex logic by digital</td></tr>
<tr><td><strong>Example</strong></td><td>MẌ + DẊ + Kx = Kf(t) — suspension system</td><td>Satellite simulation (equations of motion + digital control)</td></tr>
<tr><td><strong>Limitation</strong></td><td>Cannot handle digital/discrete logic</td><td>Requires high-speed DAC and ADC</td></tr>
</table>
<p><strong>For solving differential equations:</strong></p>
<ul>
<li><strong>Analog:</strong> Each term of the equation is represented by a physical component. Integrators solve ∫, summers combine terms, scale factors apply constants. Output is a continuous voltage representing the solution.</li>
<li><strong>Hybrid:</strong> The continuous differential equation part is handled by analog components, while boundary conditions, logic decisions, and data logging are handled by the digital computer. This gives the real-time speed of analog with the flexibility of digital.</li>
</ul>`},
  {year:"2015 F", marks:"5", repeats:1, q:"Explain how continuous model can be solved numerically with an example", occ:[{year:"2015 F", marks:"5", q:"Explain how continuous model can be solved numerically with an example"}],
   answer:`<h4>Answer</h4>

<h4>Why a continuous model has to be solved numerically</h4>

<p>A continuous model describes the system by <strong>differential equations</strong>. The first step is always to write it in <strong>state form</strong> — first-order, one equation per state variable:</p>

<div class="formula-box"><span class="fb-label">State form</span>

dx/dt = f(x, t),&nbsp;&nbsp; x(0) = x&#8320;

A higher-order equation is reduced first:&nbsp; x&#8243; = g(x, x&#8242;, t) &nbsp;&#8594;&nbsp; x&#8321; = x, &#160;x&#8322; = x&#8242;, &#160;x&#8321;&#8242; = x&#8322;, &#160;x&#8322;&#8242; = g(x&#8321;, x&#8322;, t)</div>

<p>Only a few equations have a closed-form solution, so the trajectory is obtained by <strong>numerical integration</strong>: from the known state at time t&#8345;, step forward by a small interval h and use the derivative to predict the state at t&#8345;&#8330;&#8321;. The process repeats until the required time.</p>

<table class="comparison-table">

<tr><th>Method</th><th>Formula</th><th>Accuracy</th></tr>

<tr><td><strong>Euler</strong> (first order)</td><td>y&#8345;&#8330;&#8321; = y&#8345; + h&#183;f(t&#8345;, y&#8345;)</td><td>O(h&#178;) per step, O(h) overall — simplest, needs a small h</td></tr>

<tr><td><strong>Heun / improved Euler</strong></td><td>Euler predicts, then the slopes at both ends of the step are averaged</td><td>O(h&#179;) per step, O(h&#178;) overall</td></tr>

<tr><td><strong>Runge&#8211;Kutta 4</strong></td><td>y&#8345;&#8330;&#8321; = y&#8345; + (h/6)(k&#8321; + 2k&#8322; + 2k&#8323; + k&#8324;), with four slope evaluations per step</td><td>O(h&#8309;) per step, O(h&#8308;) overall — the standard choice</td></tr>

</table>

<div class="worked">

<div class="worked-head"><span>Euler solution of the continuous model dy/dt = &#8722;y, y(0) = 1</span><span class="meta">h = 0.1, five steps</span></div>

<div class="worked-givens">

<div><span>Equation</span><b>dy/dt = &#8722;y</b></div>

<div><span>Initial condition</span><b>y(0) = 1</b></div>

<div><span>Step size</span><b>h = 0.1</b></div>

<div><span>Steps</span><b>5 &#8594; t = 0.5</b></div>

</div>

<ol class="worked-steps">

<li><span class="worked-calc">Recursion: y&#8345;&#8330;&#8321; = y&#8345; + h(&#8722;y&#8345;) = y&#8345;(1 &#8722; h) = 0.9 y&#8345;</span><span class="worked-note">Because the equation is linear, the Euler step collapses to a simple multiplication by 0.9.</span></li>

<li><span class="worked-calc">Step 1: y&#8321; = 1 + 0.1(&#8722;1) = 0.90000

Step 2: y&#8322; = 0.9 + 0.1(&#8722;0.9) = 0.81000

Step 3: y&#8323; = 0.81 &#8722; 0.081 = 0.72900

Step 4: y&#8324; = 0.729 &#8722; 0.0729 = 0.65610

Step 5: y&#8325; = 0.6561 &#8722; 0.06561 = 0.59049</span></li>

<li><span class="worked-calc">Comparison with the exact solution y(t) = e&#8315;&#7511;:</span>

<table>

<tr><th>t</th><th>Euler y&#8345;</th><th>Exact e&#8315;&#7511;</th><th>Error</th></tr>

<tr><td>0.0</td><td>1.00000</td><td>1.00000</td><td>0.00000</td></tr>

<tr><td>0.1</td><td>0.90000</td><td>0.90484</td><td>0.00484</td></tr>

<tr><td>0.2</td><td>0.81000</td><td>0.81873</td><td>0.00873</td></tr>

<tr><td>0.3</td><td>0.72900</td><td>0.74082</td><td>0.01182</td></tr>

<tr><td>0.4</td><td>0.65610</td><td>0.67032</td><td>0.01422</td></tr>

<tr><td>0.5</td><td><strong>0.59049</strong></td><td>0.60653</td><td><strong>0.01604</strong></td></tr>

</table></li>

<li><span class="worked-calc">Relative error at t = 0.5: 0.01604 / 0.60653 = 2.6 %</span><span class="worked-note">Euler always under-shoots here because every step uses the slope from the START of the interval, when the curve is steepest. Halving h to 0.05 gives y(0.5) = 0.95&#185;&#8304; = 0.59874, i.e. an error of 1.28 % — the error falls in proportion to h, exactly as O(h) predicts.</span></li>

</ol>

<p class="worked-result">Numerical solution: y(0.5) &#8776; <strong>0.5905</strong> instead of the exact 0.6065 — error 0.0160 (2.6 %)</p>

</div>

<p><strong>Practical points to write down:</strong></p>

<ul>

<li><strong>Step size is a trade-off.</strong> Too large: truncation error grows and the solution can become unstable. Too small: round-off error accumulates and the computing cost rises. Stability for Euler requires h|&#8706;f/&#8706;y| &#8804; 2.</li>

<li><strong>Higher-order methods buy accuracy cheaply.</strong> RK4 with h = 0.1 is far more accurate than Euler with the same h, which is why every continuous simulation language offers RK4 as a selectable method.</li>

<li><strong>Stiff systems</strong> (very different time constants) need implicit methods such as Gear's, because an explicit method would be forced to use a tiny step.</li>

<li><strong>Events and thresholds</strong> must be handled outside the integrator: the state is monitored between steps and, when a limit is crossed, the exact crossing time is found and the step restarted.</li>

<li><strong>This is what a continuous simulation language does internally.</strong> CSSL, CSMP, ACSL and Simulink let the modeller <em>write the equations</em>; the package chooses the integrator, the step size and the output interval. DYNAMO uses a fixed step and is a special case.</li>

</ul>`},
  {year:"2015 F", marks:"5", repeats:1, q:"Explain the analogy method of system study with suitable example", occ:[{year:"2015 F", marks:"5", q:"Explain the analogy method of system study with suitable example"}],
   answer:`<h4>Answer</h4>

<h4>The analogy method</h4>

<p>In the analogy method the real system is never built. Instead a <strong>different physical system that obeys the same mathematical equations</strong> is constructed and studied, and its behaviour is translated back into the language of the original system. Two systems are analogues when their describing equations have the same form — then a measurement on the cheap system is a measurement on the real one.</p>

<table class="comparison-table">

<tr><th>Type of analogy</th><th>Idea</th><th>Example</th></tr>

<tr><td><strong>Direct analogy</strong></td><td>The same equation holds term by term, only the physical variables change</td><td>Mechanical Mx&#8243; + Cx&#8242; + Kx = F&#8202;(t) against the electric circuit Lq&#8243; + Rq&#8242; + q/C = E&#8202;(t)</td></tr>

<tr><td><strong>Indirect analogy</strong></td><td>A transformation links equations of different form (force&#8211;voltage, force&#8211;current)</td><td>Hydraulic, thermal and fluid networks represented by an equivalent electrical network</td></tr>

<tr><td><strong>Analog computer</strong></td><td>The equations are wired directly on operational amplifiers acting as integrators and summers</td><td>The three-compartment model in the next question</td></tr>

</table>

<h4>Worked example — a mass&#8211;spring&#8211;damper and its electrical analogue</h4>

<div class="worked">

<div class="worked-head"><span>Correspondence of the two systems</span><span class="meta">direct analogy</span></div>

<ol class="worked-steps">

<li><span class="worked-calc">Mechanical system (mass M, damper C, spring K, drive force F):

M&#8202;x&#8243; + C&#8202;x&#8242; + K&#8202;x = F&#8202;(t)</span></li>

<li><span class="worked-calc">Series RLC circuit (inductance L, resistance R, capacitance C&#8320;, applied voltage E, charge q):

L&#8202;q&#8243; + R&#8202;q&#8242; + (1/C&#8320;)&#8202;q = E&#8202;(t)</span></li>

<li><span class="worked-calc">The two equations are identical in form, so we may substitute:

displacement x &#8596; charge q&nbsp;&nbsp;&#183;&nbsp;&nbsp;velocity x&#8242; &#8596; current i = q&#8242;&nbsp;&nbsp;&#183;&nbsp;&nbsp;force F &#8596; voltage E

mass M &#8596; inductance L&nbsp;&nbsp;&#183;&nbsp;&nbsp;damping C &#8596; resistance R&nbsp;&nbsp;&#183;&nbsp;&nbsp;stiffness K &#8596; 1/C&#8320;</span></li>

<li><span class="worked-calc">Build the circuit, scale the variables (&#945;&#183;x = q, &#946;&#183;F = E), excite it with E(t) and record the current. The recorded curve is the vibration of the mass, and the resonance frequency is read off directly as &#969; = 1/&#8730;(LC&#8320;) or &#8730;(K/M).</span><span class="worked-note">Scaling is essential: the physical ranges of the two systems are wildly different, so each variable is multiplied by its own scale factor so that the electrical quantity stays inside the amplifier's &#177;10 V range.</span></li>

</ol>

<p class="worked-result">The mechanical response is measured on an electrical circuit — no mass, spring or damper is built.</p>

</div>

<p><strong>Advantages:</strong> the analogue is cheap and can be built long before the real system exists; parameters are changed by turning a potentiometer or swapping a component instead of rebuilding hardware; dangerous and expensive tests become safe; and the response appears <em>continuously and in real time</em>, which is ideal for control studies.</p>

<p><strong>Limitations:</strong> accuracy is limited by component tolerances and by amplifier drift; scaling errors are easy to make and hard to spot; it is difficult to represent nonlinearities, and impossible to represent discrete events or stochastic behaviour. For these reasons digital simulation has replaced the analogy method except in specialist real-time control work — but the <em>idea</em> of an analogue survives inside the analog-computer style of modelling used in the next question.</p>`},
  {year:"2015 F", marks:"5", repeats:1, q:"Illustrate the possible event interactions in Hybrid Simulation", occ:[{year:"2015 F", marks:"5", q:"State some types of Simulation· languages. Illustrate the possible event interactions in Hybrid Simulation"}],
   answer:`<h4>Answer</h4>

<h4>Hybrid simulation</h4>

<p>A <strong>hybrid model</strong> contains both continuous parts (differential equations, integrated in steps of &#916;t) and discrete parts (events that change the state instantly). The two parts are not independent: they interact, and it is exactly those interactions that the question is about.</p>
<figure class="figure-wrap">
<svg class="figure wide" viewBox="0 0 900 380" role="img" aria-label="A continuous trajectory of state h against time, with three discrete event interactions marked. The level falls continuously to the 20 percent line, where an event switches the pump on and the slope becomes positive. It rises continuously to the 85 percent line, where an event switches the pump off and the slope becomes negative. Later, a discrete event opens a valve and the state jumps vertically down to a new value, after which the trajectory rises again.">
<path class="fig-axis" d="M 70,320 V 40"/>
<path class="fig-axis" d="M 70,320 H 862"/>
<text class="fig-t sm start" x="78" y="36">state h(t)</text>
<text class="fig-t sm end" x="856" y="340">time t</text>
<path class="fig-edge acc" d="M 70,128 H 862"/>
<text class="fig-t sm acc start" x="78" y="120">85 % — pump OFF</text>
<path class="fig-edge acc" d="M 70,272 H 862"/>
<text class="fig-t sm acc start" x="78" y="264">20 % — pump ON</text>
<path class="fig-curve" d="M 70,170 L 250,272 L 520,128 L 690,208"/>
<path class="fig-edge dan" d="M 690,208 V 262"/>
<path class="fig-curve" d="M 690,262 L 850,118"/>
<circle class="fig-dot acc" cx="250" cy="272" r="5"/>
<circle class="fig-dot acc" cx="520" cy="128" r="5"/>
<circle class="fig-dot acc" cx="690" cy="208" r="5"/>
<circle class="fig-dot acc" cx="690" cy="262" r="5"/>
<text class="fig-t sm start" x="200" y="300">event: h falls through 20 % &#8594; pump ON</text>
<text class="fig-t sm start" x="430" y="106">event: h reaches 85 % &#8594; pump OFF</text>
<text class="fig-t sm end" x="680" y="240">discrete event: valve opened — the state jumps</text>
<text class="fig-t sm start" x="78" y="360">Between events the trajectory is integrated continuously; each dot is an instant at which an event changes either the value or the slope.</text>
</svg>
<figcaption>Fig 3.3 — <strong>Event interactions in a hybrid model</strong>, drawn on one trajectory. The amber dashed lines are the two thresholds, the indigo curve is the continuous integration between them, each dot is an instant at which an event fires, and the thick red vertical is the one interaction that is not continuous at all — a <em>state jump</em>, where the variable skips the values in between instead of passing through them. A slope change, a threshold crossing and a jump are the three shapes every interaction in the list above takes on a trajectory; the rest differ in <em>which</em> equation the event changes, not in how it looks.</figcaption>
</figure>

<h4>Possible event interactions</h4>

<ol>

<li><strong>Discrete event changes a continuous state (state jump).</strong> An event sets the state variable to a new value immediately — the trajectory has a vertical jump. <em>Example:</em> a tank that is emptied instantaneously when a valve is opened, or a cash balance that is credited on payday.</li>

<li><strong>Discrete event changes a derivative (parameter event).</strong> The state stays continuous but its rate of change changes abruptly. <em>Example:</em> a machine breaks down, so the inflow rate Q&#8202;in in dh/dt = Q&#8202;in/A drops to zero; the level keeps its value but the slope changes.</li>

<li><strong>Continuous variable crossing a threshold causes a discrete event (state event).</strong> The state is monitored during integration; when it reaches a limit, an event is scheduled or fired. <em>Example:</em> the tank level reaching the overflow mark and tripping an alarm; a thermostat switching the heater off when the temperature reaches a set point.</li>

<li><strong>Discrete event changes the model structure (topology event).</strong> The number or form of the equations itself changes. <em>Example:</em> the second server in a repair shop is commissioned when the queue of waiting machines exceeds five, adding a term to the throughput equation.</li>

<li><strong>Continuous variable controls a discrete decision (endogenous, self-induced event).</strong> A route or a service discipline depends on a continuous quantity. <em>Example:</em> in a hybrid bank model the queue switches from FIFO to VIP-priority when the average waiting time crosses ten minutes.</li>

<li><strong>Exogenous event from outside the model.</strong> An arrival, a scheduled price change or an operator command enters from the environment and disturbs both parts at once.</li>

<li><strong>Interaction through the clock itself.</strong> The discrete part decides <em>where</em> the continuous integrator may step and <em>when</em> integration must be interrupted; the continuous part in turn decides which event the discrete part must schedule next. This two-way dependency is what makes hybrid models difficult.</li>

<li><strong>Simultaneous and near-simultaneous events.</strong> Two events may fall at the same instant or within one integration step. Their order then changes the result. <em>Example:</em> a machine fails at the very moment its repair is completed.</li>

</ol>

<h4>Example that combines all of them — a tank with a level-controlled pump</h4>

<p>The level h(t) is continuous: dh/dt = (Q&#8202;pump &#8722; Q&#8202;out)/A. The pump is discrete: it is switched ON when h falls to 20 % and OFF when h reaches 85 %. As the level falls through 20 % an event changes Q&#8202;pump from 0 to Q&#8202;p&#8202;ump (interaction 2 and 3); the rise is then continuous until the 85 % crossing fires the OFF event; a valve failure is an exogenous event (6); and if the pump capacity is halved while the tank is filling, the model structure is reinterpreted (4).</p>

<h4>Why it matters in practice</h4>

<p>Event detection must be precise: the integrator has to step <em>exactly</em> to the crossing time (by interpolating the state and re-stepping from there), otherwise the event is missed or fires late. Step-size control is therefore tied to root-finding on the threshold functions. <strong>Chattering</strong> (also called Zeno behaviour) happens when events fire faster and faster — a level oscillating about its set point — and needs a minimum-dwell-time rule. Processing events one integration step late is the classic hybrid-model bug.</p>`},
  {year:"2012 C", marks:"5", repeats:1, q:"Solve equations by analog method: X₁′= −K₁₂X₁ + K₂₁X₂; X₂′= K₁₂X₁ − (K₂₁+K₂₃)X₂; X₃′= K₂₃X₂",
   answer:`<h4>Answer</h4>

<p>The three given equations are a <strong>compartment (linear multi-state) model</strong> — three state variables with constant transfer coefficients. Solving them "by the analog method" means wiring an analog computer so that the equations are satisfied continuously.</p>

<div class="formula-box"><span class="fb-label">Given model</span>

X&#8321;&#8242; = &#8722;K&#8321;&#8322;X&#8321; + K&#8322;&#8321;X&#8322;

X&#8322;&#8242; = &#160;&#160;K&#8321;&#8322;X&#8321; &#8722; (K&#8322;&#8321; + K&#8322;&#8323;)X&#8322;

X&#8323;&#8242; = &#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;&#160;K&#8322;&#8323;X&#8322;

Mass balance check: X&#8321; + X&#8322; + X&#8323; = constant, so no material is created or destroyed.</div>

<h4>1. Elements needed</h4>

<table class="comparison-table">

<tr><th>Analog element</th><th>Symbol</th><th>Job in this model</th></tr>

<tr><td>Integrator (summing integrator)</td><td>&#8747;</td><td>Produces &#8722;X&#8342; from X&#8342;&#8242; and applies the initial condition</td></tr>

<tr><td>Coefficient potentiometer</td><td>&#9675; with a fraction</td><td>Multiplies a variable by K&#8321;&#8322;, K&#8322;&#8321;, K&#8322;&#8323;</td></tr>

<tr><td>Summing inverter</td><td>&#8721; with unity gain</td><td>Adds the incoming terms and corrects the algebraic signs</td></tr>

<tr><td>IC (initial condition) logic</td><td>IC</td><td>Loads X&#8321;(0), X&#8322;(0), X&#8323;(0) before a run begins</td></tr>

</table>

<h4>2. Block diagram</h4>

<p>Read it one row at a time. A row is: <em>coefficient potentiometers</em> (the ○○○ symbols) → a <em>summing inverter</em> that adds the terms and flips the algebraic sign → an <em>integrator</em>, which turns the derivative back into the state variable. Because an integrator inverts, every state variable leaves the diagram negated — that is why you see −X₁, −X₂, −X₃ at the right.</p>

<figure class="figure-wrap">

<svg class="figure wide" viewBox="0 0 712 464" role="img" aria-label="Analog-computer block diagram of the three-compartment liver model. Row one: X1 through potentiometer K12 and X2 through potentiometer K21 feed a summing inverter whose output is X1 prime, and an integrator with initial condition X1 of 0 produces minus X1. Row two: X1 through K12 and X2 through K21 plus K23 feed a summing inverter producing X2 prime, and an integrator with initial condition X2 of 0 produces minus X2. Row three: X2 through K23 feeds a summing inverter producing X3 prime, and an integrator with initial condition X3 of 0 produces minus X3.">

<defs><marker id="fg3a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>

<text class="fig-t sm" x="70" y="24">potentiometer</text>
<text class="fig-t sm" x="303" y="24">summing inverter</text>
<text class="fig-t sm" x="545" y="24">integrator</text>

<rect class="fig-node" x="14" y="56" width="112" height="28" rx="6"/>
<text class="fig-t mono" x="70" y="75">X₁ × K₁₂</text>
<rect class="fig-node" x="14" y="96" width="112" height="28" rx="6"/>
<text class="fig-t mono" x="70" y="115">X₂ × K₂₁</text>
<path class="fig-edge pri" d="M126,70 H176 V82 H200" marker-end="url(#fg3a)"/>
<path class="fig-edge pri" d="M126,110 H176 V98 H200" marker-end="url(#fg3a)"/>
<rect class="fig-node pri" x="206" y="54" width="194" height="72" rx="10"/>
<text class="fig-t sm" x="220" y="100">Σ</text>
<text class="fig-t mono" x="310" y="95">−K₁₂X₁ + K₂₁X₂</text>
<path class="fig-edge" d="M400,90 H464" marker-end="url(#fg3a)"/>
<text class="fig-t sm" x="432" y="80">X₁′</text>
<rect class="fig-node sec" x="470" y="54" width="150" height="72" rx="10"/>
<text class="fig-t" x="545" y="86">∫ dt</text>
<text class="fig-t sm" x="545" y="106">IC = X₁(0)</text>
<path class="fig-edge sec" d="M620,90 H648" marker-end="url(#fg3a)"/>
<text class="fig-t start" x="656" y="95">−X₁</text>

<rect class="fig-node" x="14" y="198" width="112" height="28" rx="6"/>
<text class="fig-t mono" x="70" y="217">X₁ × K₁₂</text>
<rect class="fig-node" x="14" y="238" width="112" height="28" rx="6"/>
<text class="fig-t mono" x="70" y="257">X₂ × (K₂₁+K₂₃)</text>
<path class="fig-edge pri" d="M126,212 H176 V224 H200" marker-end="url(#fg3a)"/>
<path class="fig-edge pri" d="M126,252 H176 V240 H200" marker-end="url(#fg3a)"/>
<rect class="fig-node pri" x="206" y="196" width="194" height="72" rx="10"/>
<text class="fig-t sm" x="220" y="242">Σ</text>
<text class="fig-t mono" x="310" y="237">K₁₂X₁ − (K₂₁+K₂₃)X₂</text>
<path class="fig-edge" d="M400,232 H464" marker-end="url(#fg3a)"/>
<text class="fig-t sm" x="432" y="222">X₂′</text>
<rect class="fig-node sec" x="470" y="196" width="150" height="72" rx="10"/>
<text class="fig-t" x="545" y="228">∫ dt</text>
<text class="fig-t sm" x="545" y="248">IC = X₂(0)</text>
<path class="fig-edge sec" d="M620,232 H648" marker-end="url(#fg3a)"/>
<text class="fig-t start" x="656" y="237">−X₂</text>

<rect class="fig-node" x="14" y="360" width="112" height="28" rx="6"/>
<text class="fig-t mono" x="70" y="379">X₂ × K₂₃</text>
<path class="fig-edge pri" d="M126,374 H200" marker-end="url(#fg3a)"/>
<rect class="fig-node pri" x="206" y="338" width="194" height="72" rx="10"/>
<text class="fig-t sm" x="220" y="384">Σ</text>
<text class="fig-t mono" x="303" y="379">K₂₃X₂</text>
<path class="fig-edge" d="M400,374 H464" marker-end="url(#fg3a)"/>
<text class="fig-t sm" x="432" y="364">X₃′</text>
<rect class="fig-node sec" x="470" y="338" width="150" height="72" rx="10"/>
<text class="fig-t" x="545" y="370">∫ dt</text>
<text class="fig-t sm" x="545" y="390">IC = X₃(0)</text>
<path class="fig-edge sec" d="M620,374 H648" marker-end="url(#fg3a)"/>
<text class="fig-t start" x="656" y="379">−X₃</text>

<text class="fig-t sm start" x="14" y="444">Three states → three integrators; a shared variable is tapped into every row that needs it.</text>

</svg>

<figcaption>Fig 3.4 — Analog-computer block diagram for the 2012 compartment model. Each row produces one derivative and integrates it; the potentiometer values are the transfer coefficients K₁₂, K₂₁, K₂₃ from the given equations.</figcaption>

</figure>

<details class="fig-source">
<summary>Original ASCII sketch — kept for provenance</summary>
<div class="code-block">        POT K&#8321;&#8322;                     SUMMING INVERTER

 X&#8321; ──&#9675;&#9675;&#9675;&#9654; ─&#9484;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9488;              INTEGRATOR

  &#9650;                &#9474;  &#8722;K&#8321;&#8322;X&#8321; + K&#8322;&#8321;X&#8322;  &#9474;&#9472;&#9654; &#9484;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9488; ──&#9654; &#8722;X&#8321;

  &#9474;                &#9492;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9496;              &#9474;  &#8747; dt     &#9474;      ( = X&#8321; inverted )

  &#9474;        POT K&#8322;&#8321;&#9654;   = X&#8321;&#8242;                                &#9474; IC = X&#8321;(0)&#9474;

  &#9474;                                                              &#9492;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9496;

  &#9474;  X&#8321; ──&#9675;&#9675;&#9675;&#9654; ─&#9484;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9488;              INTEGRATOR

  &#9474;  X&#8322; ──&#9675;&#9675;&#9675;&#9654; ─&#9474; K&#8321;&#8322;X&#8321; &#8722; (K&#8322;&#8321;+K&#8322;&#8323;)X&#8322; &#9474;&#9472;&#9654; &#9484;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9488; ──&#9654; &#8722;X&#8322;

  &#9474;      POT K&#8322;&#8323;&#9654;    &#9492;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9496; = X&#8322;&#8242;   &#9474;  &#8747; dt     &#9474;

  &#9474;                                                              &#9474; IC = X&#8322;(0)&#9474;

  &#9474;                                                              &#9492;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9496;

  &#9474;  X&#8322; ──&#9675;&#9675;&#9675;&#9654; &#9484;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9488;              INTEGRATOR

  &#9474;    POT K&#8322;&#8323;     &#9474;        K&#8322;&#8323;X&#8322;           &#9474;&#9472;&#9654; &#9484;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9488; ──&#9654; &#8722;X&#8323;

  &#9492;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9496; = X&#8323;&#8242;   &#9474;  &#8747; dt     &#9474;

                                                                     &#9474; IC = X&#8323;(0)&#9474;

                                                                     &#9492;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9472;&#9496;</div>
</details>

<h4>3. Procedure</h4>

<ol>

<li><strong>Write the model in state form.</strong> It already is: each X&#8342;&#8242; is a linear combination of the state variables.</li>

<li><strong>Wire one integrator per state variable.</strong> Each integrator's <em>input</em> is that variable's derivative and its <em>output</em> is the variable (inverted, which is why analog diagrams alternate between normal and inverted signals).</li>

<li><strong>Form each derivative.</strong> Feed the appropriate variables through coefficient potentiometers into a summing inverter, so the summer output is X&#8342;&#8242;. For X&#8321;&#8242; the potentiometers are set to K&#8321;&#8322; and K&#8322;&#8321;; for X&#8322;&#8242; to K&#8321;&#8322; and (K&#8322;&#8321; + K&#8322;&#8323;); for X&#8323;&#8242; to K&#8322;&#8323;.</li>

<li><strong>Close the loop.</strong> The integrator outputs are the summer inputs — that is what makes the machine a model rather than a calculator.</li>

<li><strong>Set the initial conditions</strong> with the IC logic: X&#8321;(0), X&#8322;(0), X&#8323;(0) are placed on the corresponding integrators.</li>

<li><strong>Release IC and record.</strong> X&#8321;(t), X&#8322;(t) and X&#8323;(t) are read at the integrator outputs; the mass-balance check X&#8321; + X&#8322; + X&#8323; = constant is the built-in validation.</li>

</ol>

<p><strong>Why the diagram is the right answer here:</strong> the analog computer solves the equations <em>simultaneously</em> and in real time, with no numerical integration error apart from amplifier drift — which is precisely why the analogy method was used for compartment and control models before digital machines took over. The same diagram on a digital computer is the CSSL/Simulink block set: three integrators, three gain blocks and three summing junctions.</p>`},
  {year:"2010 F", marks:"4", repeats:1, q:"Represent Ax'' + Bx' + Cx + D = 0 in analog computer block diagram.",
   answer:`<h4>Answer</h4>
<p>Given: <strong>Ax'' + Bx' + Cx + D = 0</strong></p>
<p>Rearranging: <strong>Ax'' = -Bx' - Cx - D</strong></p>
<p>Therefore: <strong>x'' = (-Bx' - Cx - D) / A</strong></p>
<figure class="figure-wrap">
<svg class="figure wide" viewBox="0 0 950 342" role="img" aria-label="Analog-computer block diagram of the equation A x double dot plus B x dot plus C x plus D equals zero. A constant block supplies minus D and a summer computes minus B x dot minus C x minus D; the sum is scaled by one over A to give x double dot; an integrator gives x dot, an inverter gives minus x dot, a second integrator gives minus x, and a second inverter gives x. Dashed feedback lines carry the damping term from x dot with gain B and the spring term from x back into the summer with gain C.">
<defs><marker id="fg3f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker><marker id="fg3g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head acc"/></marker></defs>
<text class="fig-t sm start" x="20" y="24">Analog wiring of  A x'' + B x' + C x + D = 0</text>
<rect class="fig-node" x="20" y="112" width="76" height="44" rx="8"/>
<text class="fig-t mono" x="58" y="140">−D</text>
<text class="fig-t sm" x="58" y="176">constant</text>
<path class="fig-edge" d="M96,134 H116" marker-end="url(#fg3f)"/>
<rect class="fig-node pri" x="120" y="96" width="170" height="76" rx="10"/>
<text class="fig-t sm start" x="134" y="118">Σ</text>
<text class="fig-t mono" x="205" y="134">−Bẋ − Cx − D</text>
<text class="fig-t sm" x="205" y="158">summer</text>
<path class="fig-edge" d="M290,134 H314" marker-end="url(#fg3f)"/>
<rect class="fig-node" x="318" y="96" width="84" height="76" rx="10"/>
<text class="fig-t mono" x="360" y="142">× 1/A</text>
<path class="fig-edge" d="M402,134 H426" marker-end="url(#fg3f)"/>
<text class="fig-t mono sm" x="414" y="154">ẍ</text>
<rect class="fig-node sec" x="430" y="96" width="84" height="76" rx="10"/>
<text class="fig-t" x="472" y="140">∫ dt</text>
<text class="fig-t sm" x="472" y="160">integrator</text>
<path class="fig-edge" d="M514,134 H538" marker-end="url(#fg3f)"/>
<text class="fig-t mono sm" x="526" y="154">ẋ</text>
<rect class="fig-node" x="542" y="96" width="84" height="76" rx="10"/>
<text class="fig-t mono" x="584" y="142">× (−1)</text>
<path class="fig-edge" d="M626,134 H650" marker-end="url(#fg3f)"/>
<text class="fig-t mono sm" x="638" y="154">−ẋ</text>
<rect class="fig-node sec" x="654" y="96" width="84" height="76" rx="10"/>
<text class="fig-t" x="696" y="140">∫ dt</text>
<text class="fig-t sm" x="696" y="160">integrator</text>
<path class="fig-edge" d="M738,134 H762" marker-end="url(#fg3f)"/>
<text class="fig-t mono sm" x="750" y="154">−x</text>
<rect class="fig-node" x="766" y="96" width="84" height="76" rx="10"/>
<text class="fig-t mono" x="808" y="142">× (−1)</text>
<path class="fig-edge" d="M850,134 H886" marker-end="url(#fg3f)"/>
<circle class="fig-dot" cx="892" cy="134" r="3.5"/>
<text class="fig-t start" x="902" y="140">x(t)</text>
<path class="fig-edge acc" d="M526,138 V52 H205 V92" marker-end="url(#fg3g)"/>
<text class="fig-t sm acc" x="600" y="44">damping gain B</text>
<path class="fig-edge acc" d="M892,138 V300 H205 V176" marker-end="url(#fg3g)"/>
<text class="fig-t sm acc" x="640" y="292">spring gain C</text>
</svg>
<figcaption>Fig 3.5 — <strong>Ax'' + Bx' + Cx + D = 0</strong> wired as an analog computer. The constant term D is the only input; the two dashed taps return the damping term (gain B, taken from ẋ) and the spring term (gain C, taken from x) to the summer, and the summer is where their minus signs are applied. Read it as the ten steps above written as a picture: because the highest derivative is on the left of the equation and the lower ones are fed back, an analog machine solves it in real time with only one summer, two integrators and two inverters.</figcaption>
</figure>
<p><strong>Block Diagram Construction:</strong></p>
<ol>
<li>Start with three signals: -Bx', -Cx, and -D</li>
<li>Feed all three into a <strong>Summer (Adder)</strong> → output = -Bx' - Cx - D</li>
<li>Pass through <strong>Scale Factor (1/A)</strong> → output = x'' = (-Bx' - Cx - D)/A</li>
<li>Pass x'' through <strong>Integrator</strong> → output = x'</li>
<li>Pass x' through <strong>Inverter</strong> → output = -x'</li>
<li>Pass -x' through <strong>Scale Factor (B)</strong> → output = -Bx' (feed back to summer)</li>
<li>Pass x' through second <strong>Integrator</strong> → output = x</li>
<li>Pass x through <strong>Inverter</strong> → output = -x</li>
<li>Pass -x through <strong>Scale Factor (C)</strong> → output = -Cx (feed back to summer)</li>
<li>Constant -D is also fed to the summer</li>
</ol>
<p>The feedback loop continuously solves the differential equation in real-time.</p>`}
]
};

;
/* ch4.js */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS[4] = {
learn: `
<h2>4.1 Elements of Queuing System</h2>
<p>A <strong>queuing system</strong> (also known as a queuing model) is a mathematical concept used to analyze the behavior of waiting lines or queues.</p>
<div class="concept-box">
<h4>Basic Structure</h4>
<p>Customers → Arrival → Queue (Waiting Line) → Service Facility → Departure</p>
</div>

<figure class="figure-wrap">

<svg class="figure wide" viewBox="0 0 900 190" role="img" aria-label="Structure of a queuing system drawn left to right: a calling population, which may be finite or infinite, feeds an arrival process; arrivals join the queue or waiting line, which has a discipline such as FIFO, LIFO, SIRO or priority; the service facility holds c servers; and served customers leave at departure.">

<defs><marker id="fg4a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>

<rect class="fig-node" x="16" y="18" width="124" height="64" rx="10"/>
<text class="fig-t" x="78" y="48">Calling</text>
<text class="fig-t" x="78" y="68">population</text>
<text class="fig-t sm" x="78" y="104">finite / infinite</text>

<path class="fig-edge" d="M140,50 H168" marker-end="url(#fg4a)"/>

<rect class="fig-node pri" x="172" y="18" width="128" height="64" rx="10"/>
<text class="fig-t" x="236" y="48">Arrival</text>
<text class="fig-t" x="236" y="68">process</text>
<text class="fig-t sm" x="236" y="104">Poisson / det. / general</text>

<path class="fig-edge" d="M300,50 H328" marker-end="url(#fg4a)"/>

<rect class="fig-node vio" x="332" y="18" width="160" height="64" rx="10"/>
<circle class="fig-dot" cx="354" cy="34" r="6"/>
<circle class="fig-dot" cx="374" cy="34" r="6"/>
<circle class="fig-dot" cx="394" cy="34" r="6"/>
<text class="fig-t" x="412" y="62">Queue</text>
<text class="fig-t sm" x="412" y="78">(waiting line)</text>
<text class="fig-t sm" x="412" y="104">FIFO · LIFO · SIRO · priority</text>

<path class="fig-edge" d="M492,50 H520" marker-end="url(#fg4a)"/>

<rect class="fig-node sec" x="524" y="18" width="176" height="64" rx="10"/>
<text class="fig-t" x="612" y="48">Service facility</text>
<rect class="fig-node" x="552" y="56" width="52" height="22" rx="5"/>
<text class="fig-t sm" x="578" y="71">server 1</text>
<rect class="fig-node" x="620" y="56" width="56" height="22" rx="5"/>
<text class="fig-t sm" x="648" y="71">server c</text>
<text class="fig-t sm" x="612" y="104">c servers (1, 2, … c)</text>

<path class="fig-edge" d="M700,50 H728" marker-end="url(#fg4a)"/>

<rect class="fig-node" x="732" y="18" width="124" height="64" rx="10"/>
<text class="fig-t" x="794" y="53">Departure</text>
<text class="fig-t sm" x="794" y="104">customers exit</text>

<text class="fig-t sm start" x="16" y="148">Every queuing problem is these five boxes plus a choice from each row of the characteristics table:</text>
<text class="fig-t sm start" x="16" y="166">arrival pattern · service pattern · number of servers · number of phases · discipline · capacity · population.</text>

</svg>

<figcaption>Fig 4.1 — Structure of a queuing system. The <strong>calling population</strong> is where customers come from, the <strong>arrival process</strong> decides when they come, the <strong>queue</strong> holds them and its <strong>discipline</strong> decides who is next, the <strong>service facility</strong> holds the servers, and <strong>departure</strong> is the exit. Mark the five boxes first, then write one sentence for each — that is the 4-mark answer.</figcaption>

</figure>

<h3>Elements</h3>
<ol>
<li><strong>Calling Population:</strong> The source of customers (finite or infinite)</li>
<li><strong>Arrival Process:</strong> How customers arrive (Poisson, deterministic, general distribution)</li>
<li><strong>Queue:</strong> The waiting line before service</li>
<li><strong>Service Mechanism:</strong> Number of servers and how they operate</li>
<li><strong>Service Time Distribution:</strong> Time to serve a customer (exponential, deterministic, normal)</li>
<li><strong>Queue Discipline:</strong> Order of service (FIFO, LIFO, Random, Priority-based)</li>
<li><strong>System Capacity:</strong> Maximum customers the system can hold</li>
<li><strong>Exit/Departure:</strong> How customers leave after service</li>
</ol>

<h2>4.2 Characteristics of a Queuing System</h2>
<p>The behaviour of a waiting line is fixed by a small set of characteristics. Every queuing problem is described by choosing one option from each row of the table below, and those choices are exactly what Kendall's notation has to record.</p>
<table class="comparison-table">
<tr><th>Characteristic</th><th>Options</th><th>Effect on the model</th></tr>
<tr><td><strong>Arrival pattern</strong></td><td>Poisson (random), deterministic (appointments), general</td><td>Poisson arrivals give exponential inter-arrival times</td></tr>
<tr><td><strong>Service pattern</strong></td><td>Exponential, deterministic, general</td><td>Exponential service means a few customers take much longer</td></tr>
<tr><td><strong>Number of servers (channels)</strong></td><td>Single or multiple</td><td>More servers cut waiting time but raise the cost</td></tr>
<tr><td><strong>Number of service phases</strong></td><td>Single phase or multiple phases</td><td>Multiple phases (registration → treatment) require a network of queues</td></tr>
<tr><td><strong>Queue discipline</strong></td><td>FIFO, LIFO, SIRO (random), priority</td><td>Priority changes the waiting time experienced by each class</td></tr>
<tr><td><strong>System capacity</strong></td><td>Finite (bounded) or infinite</td><td>Finite capacity causes blocking and balking</td></tr>
<tr><td><strong>Calling population</strong></td><td>Finite or infinite</td><td>With a finite population the arrival rate falls as the queue grows</td></tr>
<tr><td><strong>Human behaviour</strong></td><td>Balking, reneging, jockeying, collusion</td><td>Cannot be captured by the standard formulas</td></tr>
<tr><td><strong>State of the system</strong></td><td>Transient or steady state</td><td>Formulas such as L = ρ/(1−ρ) hold only in steady state</td></tr>
</table>
<div class="concept-box tip">
<h4>Transient vs Steady State</h4>
<p>The <strong>transient state</strong> is the early period after the system starts empty, when the statistics are still biased by that empty start (this is the initial-bias problem of section 7.4). The <strong>steady state</strong> is reached once the probability distribution of the system state stops changing with time. Analytic formulas are steady-state results, so a simulation must discard its warm-up period before the two can be compared fairly.</p>
</div>
<div class="concept-box">
<h4>Human Behaviour in Queues</h4>
<ul>
<li><strong>Balking:</strong> the customer sees the long queue and refuses to join.</li>
<li><strong>Reneging:</strong> the customer joins but leaves before being served.</li>
<li><strong>Jockeying:</strong> the customer switches from one queue to another.</li>
<li><strong>Collusion:</strong> a group of customers joins the queue together (one person holds the place for several).</li>
</ul>
</div>

<h2>4.3 Types of Queuing System</h2>
<table class="comparison-table">
<tr><th>Type</th><th>Description</th><th>Example</th></tr>
<tr><td><strong>Single Channel, Single Server</strong></td><td>One queue, one server</td><td>Single ATM machine</td></tr>
<tr><td><strong>Multiple Channel, Single Server</strong></td><td>Multiple queues, one server each</td><td>Bank with multiple tellers</td></tr>
<tr><td><strong>Single Channel, Multiple Server</strong></td><td>One queue, multiple servers</td><td>Airport check-in counters</td></tr>
<tr><td><strong>Multiple Channel, Multiple Server</strong></td><td>Multiple queues, multiple servers</td><td>Hospital emergency department</td></tr>
</table>

<figure class="figure-wrap">

<svg class="figure wide" viewBox="0 0 900 356" role="img" aria-label="Four queuing configurations. Single channel single server: one queue feeding one server. Multiple channel single server: two separate queues each feeding its own server. Single channel multiple servers: one shared queue feeding two servers. Multiple channel multiple servers: two queues with a pool of servers reachable from either.">

<defs><marker id="fg4b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>

<rect class="fig-node dashed" x="10" y="16" width="430" height="160" rx="12"/>
<text class="fig-t sm start" x="24" y="38">1 · Single channel, single server</text>
<text class="fig-t sm start" x="24" y="54">one queue → one server</text>
<rect class="fig-node vio" x="36" y="86" width="94" height="28" rx="6"/>
<circle class="fig-dot" cx="56" cy="100" r="5"/>
<circle class="fig-dot" cx="74" cy="100" r="5"/>
<circle class="fig-dot" cx="92" cy="100" r="5"/>
<text class="fig-t sm" x="83" y="130">queue</text>
<path class="fig-edge" d="M130,100 H214" marker-end="url(#fg4b)"/>
<circle class="fig-node sec" cx="238" cy="100" r="20"/>
<text class="fig-t" x="238" y="105">S</text>
<path class="fig-edge" d="M258,100 H312" marker-end="url(#fg4b)"/>
<text class="fig-t sm" x="336" y="105">out</text>

<rect class="fig-node dashed" x="460" y="16" width="430" height="160" rx="12"/>
<text class="fig-t sm start" x="474" y="38">2 · Multiple channel, single server</text>
<text class="fig-t sm start" x="474" y="54">one server per queue — separate lines</text>
<rect class="fig-node vio" x="486" y="72" width="94" height="26" rx="6"/>
<circle class="fig-dot" cx="506" cy="85" r="5"/>
<circle class="fig-dot" cx="524" cy="85" r="5"/>
<rect class="fig-node vio" x="486" y="118" width="94" height="26" rx="6"/>
<circle class="fig-dot" cx="506" cy="131" r="5"/>
<circle class="fig-dot" cx="524" cy="131" r="5"/>
<path class="fig-edge" d="M580,85 H674" marker-end="url(#fg4b)"/>
<circle class="fig-node sec" cx="698" cy="85" r="19"/>
<text class="fig-t" x="698" y="90">S</text>
<path class="fig-edge" d="M580,131 H674" marker-end="url(#fg4b)"/>
<circle class="fig-node sec" cx="698" cy="131" r="19"/>
<text class="fig-t" x="698" y="136">S</text>

<rect class="fig-node dashed" x="10" y="188" width="430" height="156" rx="12"/>
<text class="fig-t sm start" x="24" y="210">3 · Single channel, multiple servers</text>
<text class="fig-t sm start" x="24" y="226">one shared queue → a pool of servers</text>
<rect class="fig-node vio" x="36" y="266" width="94" height="28" rx="6"/>
<circle class="fig-dot" cx="56" cy="280" r="5"/>
<circle class="fig-dot" cx="74" cy="280" r="5"/>
<circle class="fig-dot" cx="92" cy="280" r="5"/>
<path class="fig-edge" d="M130,280 H180 V250 H214" marker-end="url(#fg4b)"/>
<path class="fig-edge" d="M130,280 H180 V310 H214" marker-end="url(#fg4b)"/>
<circle class="fig-node sec" cx="238" cy="250" r="20"/>
<text class="fig-t" x="238" y="255">S</text>
<circle class="fig-node sec" cx="238" cy="310" r="20"/>
<text class="fig-t" x="238" y="315">S</text>

<rect class="fig-node dashed" x="460" y="188" width="430" height="156" rx="12"/>
<text class="fig-t sm start" x="474" y="210">4 · Multiple channel, multiple servers</text>
<text class="fig-t sm start" x="474" y="226">many queues, many servers — either may feed</text>
<rect class="fig-node vio" x="486" y="244" width="84" height="26" rx="6"/>
<circle class="fig-dot" cx="506" cy="257" r="5"/>
<circle class="fig-dot" cx="524" cy="257" r="5"/>
<rect class="fig-node vio" x="486" y="294" width="84" height="26" rx="6"/>
<circle class="fig-dot" cx="506" cy="307" r="5"/>
<circle class="fig-dot" cx="524" cy="307" r="5"/>
<path class="fig-edge" d="M570,257 H680 V242" marker-end="url(#fg4b)"/>
<path class="fig-edge" d="M570,257 H680 V316" marker-end="url(#fg4b)"/>
<path class="fig-edge" d="M570,307 H700 V242" marker-end="url(#fg4b)"/>
<path class="fig-edge" d="M570,307 H700 V316" marker-end="url(#fg4b)"/>
<circle class="fig-node sec" cx="722" cy="242" r="18"/>
<text class="fig-t" x="722" y="247">S</text>
<circle class="fig-node sec" cx="722" cy="316" r="18"/>
<text class="fig-t" x="722" y="321">S</text>

</svg>

<figcaption>Fig 4.2 — The four configurations of §4.3, drawn as the <em>wiring between queues and servers</em>: how many lines, how many servers, and which queue reaches which server. Use the table's wording as the definition in an exam — the picture is there so that "single channel / multiple server" stops being two interchangeable phrases. Note the common slip: <strong>channel</strong> is the queue (waiting line), <strong>server</strong> is the facility that serves, and "multiple channel, single server" means several queues each with one server — not one queue with several servers, which is panel 3.</figcaption>

</figure>

<h2>4.4 Kendall's Notation</h2>
<p>A standard notation to describe characteristics of a queuing system:</p>
<div class="formula-box">A / S / C / K / N / D</div>
<table class="comparison-table">
<tr><th>Symbol</th><th>Meaning</th><th>Possible Values</th></tr>
<tr><td><strong>A</strong></td><td>Arrival Process Distribution</td><td>M (Markovian/Poisson), D (Deterministic), G (General)</td></tr>
<tr><td><strong>S</strong></td><td>Service Time Distribution</td><td>M (Markovian/Exponential), D (Deterministic), G (General)</td></tr>
<tr><td><strong>C</strong></td><td>Number of Servers</td><td>1, 2, 3, ...</td></tr>
<tr><td><strong>K</strong></td><td>System Capacity</td><td>Optional, default = ∞</td></tr>
<tr><td><strong>N</strong></td><td>Population Size</td><td>Optional, default = ∞</td></tr>
<tr><td><strong>D</strong></td><td>Service Discipline</td><td>FIFO (default), LIFO, Priority</td></tr>
</table>
<div class="example-box">
<h4>Examples</h4>
<p><strong>M/M/1:</strong> Poisson arrivals, Exponential service, 1 server, infinite capacity, infinite population, FIFO</p>
<p><strong>M/M/8/20/500/LIFO:</strong> Poisson arrivals, Exponential service, 8 servers, capacity 20, population 500, LIFO</p>
<p><strong>D/M/1/LIFO/20/95:</strong> Deterministic arrivals, Exponential service, 1 server, LIFO, capacity 20, population 95</p>
</div>

<h2>4.5 Measurement of System Performance</h2>
<div class="concept-box important">
<h4>Important Formulas (for M/M/1 queue)</h4>
<p>These formulas are very important for exam problems!</p>
</div>
<table class="comparison-table">
<tr><th>Metric</th><th>Formula</th><th>Description</th></tr>
<tr><td><strong>Arrival Rate (λ)</strong></td><td>λ = customers/unit time</td><td>Average arrivals per unit time</td></tr>
<tr><td><strong>Service Rate (μ)</strong></td><td>μ = customers/unit time</td><td>Average customers served per unit time</td></tr>
<tr><td><strong>Traffic Intensity (ρ)</strong></td><td>ρ = λ/μ</td><td>Must be < 1 for stable system</td></tr>
<tr><td><strong>Avg customers in system (L)</strong></td><td>L = ρ/(1-ρ)</td><td>Average number in entire system</td></tr>
<tr><td><strong>Avg customers in queue (Lq)</strong></td><td>Lq = ρ²/(1-ρ)</td><td>Average waiting in queue only</td></tr>
<tr><td><strong>Avg time in system (W)</strong></td><td>W = 1/μ(1-ρ)</td><td>Average total time spent</td></tr>
<tr><td><strong>Avg waiting time in queue (Wq)</strong></td><td>Wq = ρ/μ(1-ρ)</td><td>Average wait before service</td></tr>
<tr><td><strong>Idle probability (P₀)</strong></td><td>P₀ = 1-ρ</td><td>Probability system is empty</td></tr>
<tr><td><strong>n customers probability (Pₙ)</strong></td><td>Pₙ = (1-ρ)ρⁿ</td><td>Probability of n customers in system</td></tr>
</table>

<div class="worked">
<div class="worked-head"><span>Hospital emergency — M/M/1 performance measures</span><span class="meta">worked · all seven measures from λ and μ</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n1p33">n1 p33</button></p>
<div class="worked-givens">
<div><span>Arrivals</span><b>72 patients / day</b></div>
<div><span>Service time</span><b>12 min / patient</b></div>
<div><span>Servers</span><b>1 (M/M/1)</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">λ = 72 / (24 × 60) = 72 / 1440 = 0.05 patients per minute</span><span class="worked-note">λ and μ must share ONE time unit — minutes here, because the service time is in minutes.</span></li>
<li><span class="worked-calc">μ = 1 / 12 = 0.08333 patients per minute</span></li>
<li><span class="worked-calc">ρ = λ / μ = 0.05 / 0.08333 = 0.60</span><span class="worked-note">ρ &lt; 1, so the queue is stable — say this before quoting any other number.</span></li>
<li><span class="worked-calc">L  = ρ/(1 − ρ)    = 0.6/0.4       = 1.5 patients in the system</span></li>
<li><span class="worked-calc">Lq = ρ²/(1 − ρ)   = 0.36/0.4      = 0.9 patients waiting in the queue</span></li>
<li><span class="worked-calc">Wq = ρ/[μ(1 − ρ)] = 0.6/0.03333   = 18 minutes average wait</span></li>
<li><span class="worked-calc">W  = 1/[μ(1 − ρ)] = 1/0.03333     = 30 minutes total time in the system</span></li>
<li><span class="worked-calc">P₀ = 1 − ρ = 0.40  →  the single server is idle 40% of the time</span><span class="worked-note">Check: W = Wq + 1/μ = 18 + 12 = 30 ✓ and L = λW = 0.05 × 30 = 1.5 ✓</span></li>
</ol>
<div class="worked-result"><span>ρ = 0.6</span><b>L = 1.5 · Lq = 0.9 · Wq = 18 min · W = 30 min · P₀ = 0.40</b></div>
</div>

<h2>4.6 Application of Queuing System</h2>
<ul>
<li><strong>Telecommunications:</strong> Optimizing network traffic, data packet handling</li>
<li><strong>Healthcare:</strong> Patient flow, reducing waiting times</li>
<li><strong>Manufacturing:</strong> Assembly line optimization, reducing bottlenecks</li>
<li><strong>Transportation:</strong> Bus stations, traffic lights, airport security</li>
<li><strong>Banking:</strong> Customer service, teller allocation</li>
</ul>

<h2>4.7 Markov Chain</h2>
<p>A <strong>Markov chain</strong> is a mathematical model for a process that moves step by step through various states.</p>
<h3>Properties</h3>
<ol>
<li>The outcome of each experiment is one of a set of <strong>discrete states</strong></li>
<li>The outcome depends only on the <strong>present state</strong>, not any past state (memoryless property)</li>
<li>The transition probabilities remain <strong>constant</strong> from one transition to next</li>
</ol>

<h3>Steps for Future Prediction</h3>
<ol>
<li>Create current state distribution matrix <strong>Q₀</strong></li>
<li>Create the transition probability matrix <strong>P</strong></li>
<li>Calculate <strong>Q = Q₀ × Pⁿ</strong> (probability vector after n transitions)</li>
</ol>

<div class="worked">
<div class="worked-head"><span>Markov chain — Honda / Yamaha purchase after 3 purchases</span><span class="meta">2026 pattern · P³ worked by hand</span></div>
<div class="worked-givens">
<div><span>Honda → Honda</span><b>0.70</b></div>
<div><span>Honda → Yamaha</span><b>0.30</b></div>
<div><span>Yamaha → Yamaha</span><b>0.80</b></div>
<div><span>Yamaha → Honda</span><b>0.20</b></div>
<div><span>Current state</span><b>Q₀ = [1, 0] (Honda user)</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">Transition matrix P — rows are the current purchase, columns the next:</span>
<table>
<tr><th></th><th>→ Honda</th><th>→ Yamaha</th><th>Row total</th></tr>
<tr><td class="row-head">Honda now</td><td>0.70</td><td>0.30</td><td>1.00</td></tr>
<tr><td class="row-head">Yamaha now</td><td>0.20</td><td>0.80</td><td>1.00</td></tr>
<tr><td><strong>Total</strong></td><td>0.90</td><td>1.10</td><td>2.00</td></tr>
</table>
<span class="worked-note">Each <strong>row</strong> must add to 1: it is the distribution of the next purchase given the current one. The columns do <em>not</em> add to 1 — 0.90 and 1.10 here — and that is the quickest way to spot a matrix built the wrong way round.</span></li>
<li><span class="worked-calc">P² = P × P
   row H: [0.70×0.70 + 0.30×0.20,  0.70×0.30 + 0.30×0.80] = [0.55, 0.45]
   row Y: [0.20×0.70 + 0.80×0.20,  0.20×0.30 + 0.80×0.80] = [0.30, 0.70]</span></li>
<li><span class="worked-calc">P³ = P² × P
   row H: [0.55×0.70 + 0.45×0.20,  0.55×0.30 + 0.45×0.80] = [0.475, 0.525]</span></li>
<li><span class="worked-calc">Q = Q₀ × P³ = [1, 0] × P³ = first row of P³ = [0.475, 0.525]</span><span class="worked-note">Starting as a Honda user you only need row H — the second row answers the same question for a Yamaha user.</span></li>
</ol>
<div class="worked-result"><span>P(Yamaha after 3 purchases) = 0.525</span><b>52.5%</b></div>
</div>
`,

quiz: [
  {q:"Which is NOT an element of a queuing system?", options:["Calling population","Arrival process","CPU utilization","Queue discipline"], answer:2, explanation:"CPU utilization is a computer metric, not an element of queuing systems. Elements include calling population, arrival process, queue, service mechanism, etc."},
  {q:"In Kendall's notation M/M/1, what does the first M represent?", options:["Service distribution","Number of servers","Arrival process distribution","Queue discipline"], answer:2, explanation:"In A/S/C notation, the first position (A) represents the arrival process distribution. M means Markovian/Poisson arrivals."},
  {q:"Traffic intensity ρ must be ___ for a stable system:", options:["Greater than 1","Equal to 1","Less than 1","Zero"], answer:2, explanation:"For a stable queuing system, ρ = λ/μ must be less than 1. If ρ ≥ 1, the queue grows without bound."},
  {q:"If λ=5 and μ=10, the average number of customers in the system (L) is:", options:["0.5","1","2","5"], answer:1, explanation:"ρ = 5/10 = 0.5. L = ρ/(1-ρ) = 0.5/0.5 = 1 customer."},
  {q:"The probability the system is idle (P₀) equals:", options:["ρ","1-ρ","ρ²","1/ρ"], answer:1, explanation:"P₀ = 1-ρ, which is the probability that there are zero customers in the system."},
  {q:"FIFO stands for:", options:["First In First Out","First In Final Out","Final Input First Output","First Index First Order"], answer:0, explanation:"FIFO = First In, First Out. The customer who arrives first is served first."},
  {q:"A Markov chain depends on:", options:["All past states","Only present state","Future predictions","Random events only"], answer:1, explanation:"The Markov property (memoryless): The outcome depends only on the present state, not any past state."},
  {q:"In the Honda-Yamaha example, P(Yamaha after 3 purchases | current Honda user) =", options:["0.475","0.525","0.300","0.700"], answer:1, explanation:"Using Q = Q₀ × P³ where Q₀ = [1,0], the result is [0.475, 0.525]. So P(Yamaha) = 0.525."},
  {q:"Which Kendall notation represents: Poisson arrivals, 8 servers, capacity 20?", options:["M/M/8/20","M/G/8","M/M/1/20","D/M/8/20"], answer:0, explanation:"M/M/8/20 means Markovian arrivals, Markovian service, 8 servers, capacity 20."},
  {q:"For a hospital with ρ=0.6, the average queue length Lq is:", options:["0.6","0.9","1.5","2.4"], answer:1, explanation:"Lq = ρ²/(1-ρ) = 0.36/0.4 = 0.9 patients waiting in queue."}
],

past: [
  {year:"2019 F", marks:"5", repeats:4, q:"Markov Chain (Short Note)",
   answer:`<h4>Answer</h4>
<p>A <strong>Markov chain</strong> is a mathematical model for a process that moves step by step through various states. It consists of <strong>states</strong> and <strong>transition probabilities</strong>.</p>
<p><strong>Properties:</strong></p>
<ol>
<li>Outcome of each experiment is one of a set of <strong>discrete states</strong></li>
<li>Outcome depends only on the <strong>present state</strong>, not any past state (memoryless/Markov property)</li>
<li>Transition probabilities remain <strong>constant</strong> from one transition to next</li>
</ol>
<p><strong>Steps for prediction:</strong></p>
<ol>
<li>Create initial state vector Q₀</li>
<li>Create transition probability matrix P</li>
<li>Calculate Q = Q₀ × Pⁿ for n transitions</li>
</ol>
<p><strong>Applications:</strong> Weather forecasting, traffic systems, telephone systems, PageRank algorithm, stock market analysis.</p>`},
  {year:"2014 F", marks:"10", repeats:4, q:"Computing facility of PU has large no. of personal computers. 50% of days: 0 failures, 30%: 1 failure, 20%: 2 failures. Repair: 40% in 1 day, 35% in 2 days, 25% in 3 days. Verify service person's claim of being overloaded.", occ:[{year:"2014 F, 2010 F", marks:"10", q:"Computing facility of Purbanchal University — On 50% days no failure, 30% days 1 failure, 20% days 2 failures. Repair: 40% in 1 day, 35% in 2, 25% in 3. Simulate 30 days. Compute efficiency, waiting computers, avg waiting time"}],
   answer:`<h4>Answer</h4>
<p>The question asks for a 30-day manual simulation, so the first thing to set up is the random-number mapping for each of the two distributions. Both are given, so the intervals are fixed - each block is 100 &#215; the probability:</p>
<table>
<tr><th>Machines failing per day</th><th>Probability</th><th>Cumulative</th><th>Random numbers</th></tr>
<tr><td>0</td><td>0.50</td><td>0.50</td><td>00 - 49</td></tr>
<tr><td>1</td><td>0.30</td><td>0.80</td><td>50 - 79</td></tr>
<tr><td>2</td><td>0.20</td><td>1.00</td><td>80 - 99</td></tr>
</table>
<table>
<tr><th>Repair time</th><th>Probability</th><th>Cumulative</th><th>Random numbers</th></tr>
<tr><td>1 day</td><td>0.40</td><td>0.40</td><td>00 - 39</td></tr>
<tr><td>2 days</td><td>0.35</td><td>0.75</td><td>40 - 74</td></tr>
<tr><td>3 days</td><td>0.25</td><td>1.00</td><td>75 - 99</td></tr>
</table>
<p>The 30 days are then read off these two tables with a random-digit stream, exactly as in the library problem: one block of digits gives the number of failures on each day, and one digit per failed machine gives its repair time. The service person repairs one machine at a time (FIFO), so a machine that fails while he is busy joins the queue and its waiting time is counted. State the two digit streams you used, because no digits are printed in the question.</p>
<p>What follows is the check the question actually asks for - whether the service person's claim of being overloaded is correct. The mean rates settle it without depending on which 30 days were drawn:</p>
<p><strong>Failure arrival rate (λ):</strong></p>
<p>λ = 0.50×0 + 0.30×1 + 0.20×2 = <strong>0.70 machines per day</strong></p>
<p><strong>Average service time (T):</strong></p>
<p>T = 1×0.40 + 2×0.35 + 3×0.25 = 0.40 + 0.70 + 0.75 = <strong>1.85 days per machine</strong></p>
<p><strong>Service rate (μ):</strong></p>
<p>μ = 1/T = 1/1.85 = <strong>0.54 machines per day</strong></p>
<p><strong>System utilization (ρ):</strong></p>
<p>ρ = λ/μ = 0.70/0.54 = <strong>1.30</strong></p>
<div class="concept-box important">
<h4>Since ρ > 1, the system is OVERLOADED!</h4>
<p>The arrival rate exceeds the service rate. The queue will grow without bound.</p>
</div>
<p><strong>Average machines waiting:</strong></p>
<p>Lq = λ²/μ(μ-λ) = 0.70²/(0.54×(0.54-0.70)) = 0.49/(0.54×(-0.16)) = 0.49/(-0.0864) = <strong>-5.67</strong></p>
<p><em>Negative sign indicates system is overloaded and unstable</em></p>
<p><strong>Average waiting time:</strong></p>
<p>Wq = λ/μ(μ-λ) = 0.70/(0.54×(0.54-0.70)) = 0.70/(-0.0864) = <strong>-8.10 days</strong></p>
<p><strong>Conclusion:</strong> Since ρ=1.30 > 1, the service person's claim is CORRECT. The system is overloaded — a second service person must be hired.</p>`},
  {year:"2015 F, 2011 F, 2010 F", marks:"5", repeats:3, q:"Explain the arrival and departure routine queuing model for a banking system", occ:[{year:"2015 F", marks:"", q:"Explain the arrival and departure routine queuing model for a banldng system. s"}, {year:"2010 F", marks:"5", q:"Consider -the Banking system, to explain the arrival and departure routine queuing model for this banking system"}],
   answer:`<h4>Answer</h4>

<p>A queuing system is simulated by keeping only two routines — an <strong>arrival routine</strong> and a <strong>departure routine</strong> — and letting the clock jump from one of them to the next. Every other rule of the bank (queue discipline, number of tellers, statistics) is expressed inside these two routines, which is why they are asked together.</p>

<h4>Arrival routine</h4>

<div class="code-block">ARRIVAL ROUTINE

1. Generate the inter-arrival time and schedule the NEXT arrival:

      A_next = clock_now + sample(inter-arrival distribution)

2. Increment the number of customers in the system:  N = N + 1

3. Statistics for the arriving customer:

      record arrival time, record N (queue length seen on arrival)

4. If a teller is IDLE:

      a teller becomes BUSY            (IDLE = IDLE - 1, BUSY = BUSY + 1)

      waiting time of this customer = 0

      schedule a DEPARTURE event at  clock_now + sample(service time)

   else:

      join the queue                   (QUEUE = QUEUE + 1)

      the customer waits until a teller is released

5. Update the time-average statistics (area under N(t) and Q(t))

6. Return control to the timing routine</div>

<h4>Departure routine</h4>

<div class="code-block">DEPARTURE ROUTINE  (a teller finished serving a customer)

1. Free the teller:  BUSY = BUSY - 1

2. Statistics for the departing customer:

      time in system = clock_now - arrival_time

      waiting time   = start_of_service - arrival_time

      accumulate the totals for the averages

3. N = N - 1

4. If the queue is not empty:

      remove the FIRST customer (FIFO discipline)

      QUEUE = QUEUE - 1

      the teller becomes BUSY again

      waiting time of that customer = clock_now - its arrival time

      schedule a DEPARTURE at  clock_now + sample(service time)

   else:

      the teller becomes IDLE

5. Update the time-average statistics

6. Return control to the timing routine</div>

<h4>Applied to a banking system</h4>

<p>Take a branch with <strong>two tellers and one common queue</strong>. The state of the system is (N&#8342; tellers busy, number waiting), and the two event types are "customer arrives" and "a teller becomes free".</p>

<div class="worked">

<div class="worked-head"><span>Event trace, first few events of a bank run</span><span class="meta">2 tellers · queue discipline FIFO</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n1p39">n1 p39</button> <button class="page-chip" type="button" data-page="n1p40">n1 p40</button></p>

<div class="worked-givens">

<div><span>Clock 0</span><b>both tellers IDLE, QUEUE = 0</b></div>

<div><span>Next event</span><b>arrival at t = 3</b></div>

</div>

<ol class="worked-steps">

<li><span class="worked-calc">t = 3 &nbsp; ARRIVAL. Tellers: 2 idle &#8594; this customer starts service at once (wait = 0).

BUSY = 1. Departure scheduled at 3 + 6 = 9. Next arrival at 3 + 4 = 7.</span></li>

<li><span class="worked-calc">t = 7 &nbsp; ARRIVAL. One teller still idle &#8594; served immediately (wait = 0).

BUSY = 2. Departure at 7 + 5 = 12. Next arrival at 7 + 2 = 9.</span></li>

<li><span class="worked-calc">t = 9 &nbsp; ARRIVAL. Both tellers busy &#8594; the customer joins the queue. QUEUE = 1, N = 3. Next arrival at 9 + 6 = 15.</span><span class="worked-note">The arrival routine does NOT schedule a departure when the queue is used — the departure is created later, by the departure routine, when a teller is freed.</span></li>

<li><span class="worked-calc">t = 9 &nbsp; DEPARTURE (the teller from t = 3). BUSY = 1, N = 2. Queue is not empty, so the waiting customer goes straight into service: QUEUE = 0, BUSY = 2, waiting time = 9 &#8722; 9 = 0. Its departure is scheduled at 9 + 5 = 14.</span></li>

<li><span class="worked-calc">Statistics carried along: total waiting time, total time in system, maximum queue length, number of customers served, and the time-averages of N and QUEUE found by accumulating area under the step curves divided by the run length.</span></li>

</ol>

<p class="worked-result">Utilisation of the tellers = total busy time / (run length &#215; number of tellers); mean waiting time = &#931; waiting times / customers served.</p>

</div>

<p><strong>Why the two routines must be separate:</strong> arrivals and departures are the only instants at which the state can change, so the clock never needs to be advanced in fixed steps. The <em>timing routine</em> simply takes the smaller of the two scheduled event times, which makes the simulation both exact and fast. All the performance measures of the bank are then accumulated inside these routines, which is the whole point of structuring the model this way.</p>`},
  {year:"2025 M", marks:"4", repeats:2, q:"What are the elements of a queuing system?", occ:[{year:"2025 M", marks:"2", q:"List two queuing system characteristics."}],
   variants:[{year:"2025 M", marks:"2", q:"List two queuing system characteristics.", answer:`<h4>Answer</h4>
<p>Two important characteristics of a queuing system:</p>
<ol>
<li><strong>Arrival Process:</strong> The pattern in which customers arrive at the system. It can follow Poisson distribution, deterministic pattern, or general distribution. It defines the arrival rate (λ).</li>
<li><strong>Service Mechanism:</strong> Describes the number of servers, how they operate, and the service time distribution (exponential, deterministic, or normal). It defines the service rate (μ).</li>
</ol>`}],
   answer:`<h4>Answer</h4>
<p>The key elements of a queuing system are:</p>
<ol>
<li><strong>Calling Population:</strong> Source of customers that arrive (finite or infinite)</li>
<li><strong>Arrival Process:</strong> Pattern of arrivals (Poisson, deterministic, general)</li>
<li><strong>Queue:</strong> The waiting line before service begins</li>
<li><strong>Service Mechanism:</strong> Number of servers and how they operate</li>
<li><strong>Service Time Distribution:</strong> Statistical distribution of service duration (exponential, deterministic, normal)</li>
<li><strong>Queue Discipline:</strong> Rule for selecting next customer (FIFO, LIFO, Priority, Random)</li>
<li><strong>System Capacity:</strong> Maximum customers the system can hold</li>
<li><strong>Exit/Departure:</strong> How customers leave after being served</li>
</ol>`},
  {year:"2019 F", marks:"5", repeats:2, q:"Kendall's Notation (Short Note)", occ:[{year:"2011 C", marks:"5", q:"Explain the Kendall's notation in queuing system with example"}],
   answer:`<h4>Answer</h4>
<p><strong>Kendall's Notation</strong> is a standard notation used to describe queuing systems in the form: <strong>A/S/C/K/N/D</strong></p>
<ul>
<li><strong>A</strong> = Arrival process distribution (M=Markovian/Poisson, D=Deterministic, G=General)</li>
<li><strong>S</strong> = Service time distribution (M=Exponential, D=Deterministic, G=General)</li>
<li><strong>C</strong> = Number of servers</li>
<li><strong>K</strong> = System capacity (default: ∞)</li>
<li><strong>N</strong> = Population size (default: ∞)</li>
<li><strong>D</strong> = Service discipline (default: FIFO)</li>
</ul>
<p><strong>Examples:</strong></p>
<ul>
<li>M/M/1 — Simplest queuing model (Poisson arrival, Exponential service, 1 server)</li>
<li>M/M/8/20/500/LIFO — 8 servers, capacity 20, population 500, LIFO discipline</li>
</ul>`},
  {year:"2012 C", marks:"10", repeats:2, q:"For 8 customers, the inter-arrival time and service time in a single counter of a bank are given. Develop a simulation table. Inter-arrival: 0.4, 1.2, 0.5, 1.7, 0.2, 1.6, 0.2, 1.8. Service: 2.0, 0.7, 0.2, 1.1, 3.7, 0.6, 0.4, 0.7", occ:[{year:"2012 C", marks:"10", q:"Bank simulation for 8 customers (inter-arrival time and service time given) — find average waiting time, probability of wait, average queue length"}],
   answer:`<h4>Answer</h4>
<p><strong>Formulas:</strong></p>
<ul>
<li>Actual Arrival Time = Cumulative of inter-arrival time</li>
<li>Service Start Time = max(Arrival Time, Previous Service End Time)</li>
<li>Service End Time = Service Start Time + Service Time</li>
<li>Waiting Time = Service Start Time - Actual Arrival Time</li>
</ul>
<table>
<tr><th>Cust</th><th>Inter-arrival</th><th>Arrival</th><th>Service Start</th><th>Service Time</th><th>Service End</th><th>Wait</th></tr>
<tr><td>1</td><td>0.4</td><td>0.4</td><td>0.4</td><td>2.0</td><td>2.4</td><td>0</td></tr>
<tr><td>2</td><td>1.2</td><td>1.6</td><td>2.4</td><td>0.7</td><td>3.1</td><td>0.8</td></tr>
<tr><td>3</td><td>0.5</td><td>2.1</td><td>3.1</td><td>0.2</td><td>3.3</td><td>1.0</td></tr>
<tr><td>4</td><td>1.7</td><td>3.8</td><td>3.8</td><td>1.1</td><td>4.9</td><td>0</td></tr>
<tr><td>5</td><td>0.2</td><td>4.0</td><td>4.9</td><td>3.7</td><td>8.6</td><td>0.9</td></tr>
<tr><td>6</td><td>1.6</td><td>5.6</td><td>8.6</td><td>0.6</td><td>9.2</td><td>3.0</td></tr>
<tr><td>7</td><td>0.2</td><td>5.8</td><td>9.2</td><td>0.4</td><td>9.6</td><td>3.4</td></tr>
<tr><td>8</td><td>1.8</td><td>7.6</td><td>9.6</td><td>0.7</td><td>10.3</td><td>2.0</td></tr>
</table>
<p><strong>i) Average waiting time</strong> = (0+0.8+1.0+0+0.9+3.0+3.4+2.0)/8 = 11.1/8 = <strong>1.3875 min</strong></p>
<p><strong>ii) Probability of waiting</strong> = 6/8 = <strong>0.75 = 75%</strong> (6 out of 8 customers waited)</p>
<p><strong>iii) Average customers in queue</strong> = Total waiting time / Total arrival span = 11.1 / (7.6-0.4) = 11.1/7.2 = <strong>1.542</strong></p>`},
  {year:"2025 M", marks:"8", repeats:1, q:"Simulate a bank queuing system using Kendall's notation. Discuss performance metrics like average wait time. [4+4]",
   answer:`<h4>Answer</h4>
<h4>Part 1: Bank Queuing System in Kendall's Notation</h4>
<p>A typical bank with single teller: <strong>M/M/1</strong></p>
<ul>
<li><strong>M</strong> (first): Customers arrive following Poisson distribution</li>
<li><strong>M</strong> (second): Service times follow Exponential distribution</li>
<li><strong>1</strong>: Single server (one teller)</li>
<li>Infinite capacity, infinite population, FIFO discipline (defaults)</li>
</ul>
<p>If the bank has 3 tellers with capacity 50: <strong>M/M/3/50</strong></p>
<h4>Part 2: Performance Metrics</h4>
<p>For M/M/1 with λ=0.05, μ=0.0833 (hospital example):</p>
<table>
<tr><th>Metric</th><th>Formula</th><th>Value</th></tr>
<tr><td>Traffic Intensity (ρ)</td><td>λ/μ = 0.05/0.0833</td><td>0.6</td></tr>
<tr><td>Avg customers in system (L)</td><td>ρ/(1-ρ)</td><td>1.5</td></tr>
<tr><td>Avg customers in queue (Lq)</td><td>ρ²/(1-ρ)</td><td>0.9</td></tr>
<tr><td>Avg time in system (W)</td><td>1/μ(1-ρ)</td><td>30 min</td></tr>
<tr><td>Avg wait time in queue (Wq)</td><td>ρ/μ(1-ρ)</td><td>18 min</td></tr>
<tr><td>Idle probability (P₀)</td><td>1-ρ</td><td>0.4 (40%)</td></tr>
</table>`},
  {year:"2011 C", marks:"2+3", repeats:1, q:"What is queuing system? Why do we use queuing system in simulation?", occ:[{year:"2011 C", marks:"2+3+5", q:"What is queuing system? Why do we use queuing system in simulation? Explain the Kendell's notation in queuing system with example"}],
   answer:`<h4>Answer</h4>

<h4>What is a queuing system?</h4>

<p>A <strong>queuing system</strong> is any system in which customers arrive at a service facility, are served if a server is free, and otherwise wait in a queue until a server becomes available. Formally it is described by Kendall's notation <strong>A / S / c / K / d</strong> — arrival distribution, service-time distribution, number of servers, system capacity and queue discipline.</p>

<p><strong>Its five elements:</strong></p>

<ol>

<li><strong>Calling population:</strong> the source of customers — finite (a set of machines) or infinite (customers on the street).</li>

<li><strong>Arrival process:</strong> the distribution of inter-arrival times, most often Poisson (exponential inter-arrival times).</li>

<li><strong>Service mechanism:</strong> the number of servers and the service-time distribution, most often exponential.</li>

<li><strong>Queue discipline:</strong> the rule for choosing the next customer — FIFO, LIFO, priority, shortest-job-first.</li>

<li><strong>Capacity:</strong> how many customers may wait; a finite capacity creates balking, reneging or blocking.</li>

</ol>

<h4>Why we use queuing systems in simulation</h4>

<ul>

<li><strong>Analytical queuing theory only covers simple cases.</strong> M/M/1 and M/M/c have closed-form answers, but real systems have non-exponential arrivals, priority classes, impatient customers, finite buffers and servers that break down. Once any of these is present there is no formula, and simulation is the only way to get numbers.</li>

<li><strong>To predict performance before the system is built or changed.</strong> Mean waiting time, mean queue length, server utilisation, the probability of a long wait and the probability of rejection can all be estimated from the model — the same quantities that a manager wants to know.</li>

<li><strong>To test "what-if" policies cheaply and safely.</strong> Add a teller, open a second channel, change the queue discipline, vary the shift pattern — all without disturbing the real service or the real customers.</li>

<li><strong>To balance the two costs.</strong> Every extra server costs money; every waiting customer costs goodwill. A queuing simulation quantifies the trade-off, which is the real reason the model is built.</li>

<li><strong>To find the bottleneck.</strong> A single simulation run exposes which stage starves the others, information that averages alone cannot give.</li>

<li><strong>Because the same structure recurs everywhere:</strong> bank counters, hospital OPD and emergency, call centres, supermarket checkouts, traffic at a signal, jobs at a CPU, aircraft waiting for a runway, machines waiting for a repairman.</li>

</ul>

<p><strong>Typical output of such a simulation:</strong> average waiting time, average time in the system (waiting + service — Little's law gives L = &#955;W), average and maximum queue length, server utilisation, and the distribution of waiting time, not just its mean.</p>`},
  {year:"2010 C", marks:"10", repeats:1, q:"Consider the following table for time between arrivals of customers and their service times in a library system. Time between arrivals (min): 1→0.23, 2→0.37, 3→0.25, 4→0.15. Service time (min): 1→0.10, 2→0.20, 3→0.33, 4→0.22, 5→0.10, 6→0.05. Do a manual simulation for 15 customers and calculate average waiting time, average time a customer has to spend in the system and the probability of server being busy.", occ:[{year:"2010 C", marks:"10", q:"Consider the following table for time between arrivals of customers and their service times in a library system [arrival and service probability tables given]. Do a manual simulation for 15 customers and calculate average waiting time, average time a customer has to spend in the system, and the probability of server being busy"}],
   answer:`<h4>Answer</h4>

<p>A single librarian (one server) serves 15 customers who join one common queue. The question does not list the inter-arrival and service times: it gives their <em>distributions</em>, so the first job is to turn each distribution into the block of random numbers it owns, and then to trace the 15 customers against those blocks. With single-server, FIFO service the trace reduces to the recurrence</p>

<div class="formula-box"><span class="fb-label">Recurrence used</span>

A&#7522; = A&#7522;&#8331;&#8321; + IAT&#7522;&nbsp;&nbsp;(arrival time)

S&#7522; = max(A&#7522;, D&#7522;&#8331;&#8321;)&nbsp;&nbsp;(service starts at the later of arrival or the previous departure)

W&#7522; = S&#7522; &#8722; A&#7522;&nbsp;&nbsp;(waiting time)&nbsp;&nbsp;&#183;&nbsp;&nbsp;D&#7522; = S&#7522; + ST&#7522;&nbsp;&nbsp;(departure)

T&#7522; = D&#7522; &#8722; A&#7522; = W&#7522; + ST&#7522;&nbsp;&nbsp;(time in system)</div>

<div class="worked">

<div class="worked-head"><span>Single-server library counter — 15 customers simulated by hand</span><span class="meta">FIFO · all times in minutes</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n1p41">n1 p41</button> <button class="page-chip" type="button" data-page="n1p42">n1 p42</button></p>

<div class="worked-givens">

<div><span>Inter-arrival distribution</span><b>1 min → 0.23&nbsp;·&nbsp;2 min → 0.37&nbsp;·&nbsp;3 min → 0.25&nbsp;·&nbsp;4 min → 0.15</b></div>

<div><span>Service-time distribution</span><b>1 min → 0.10&nbsp;·&nbsp;2 min → 0.20&nbsp;·&nbsp;3 min → 0.33&nbsp;·&nbsp;4 min → 0.22&nbsp;·&nbsp;5 min → 0.10&nbsp;·&nbsp;6 min → 0.05</b></div>

<div><span>Servers</span><b>1 librarian</b></div>

<div><span>Queue</span><b>single, FIFO</b></div>

<div><span>Random digits</span><b>arrival stream 62 17 84 41 95 28 73 06 55 39 88 12 67 24 91&nbsp;·&nbsp;service stream 12 58 34 05 81 46 27 69 38 93 15 72 49 08 64</b></div>

</div>

<ol class="worked-steps">

<li><span class="worked-calc"><strong>Step 1 - give every outcome the random numbers it owns.</strong> Read the cumulative probability off the question's table and lay the outcomes end to end from 00. Each block is 100 &#215; its probability, so nothing here is chosen by us.

<table>
<tr><th>Time between arrivals</th><th>Probability</th><th>Cumulative</th><th>Random numbers</th></tr>
<tr><td>1 min</td><td>0.23</td><td>0.23</td><td>00 - 22</td></tr>
<tr><td>2 min</td><td>0.37</td><td>0.60</td><td>23 - 59</td></tr>
<tr><td>3 min</td><td>0.25</td><td>0.85</td><td>60 - 84</td></tr>
<tr><td>4 min</td><td>0.15</td><td>1.00</td><td>85 - 99</td></tr>
</table>

<table>
<tr><th>Service time</th><th>Probability</th><th>Cumulative</th><th>Random numbers</th></tr>
<tr><td>1 min</td><td>0.10</td><td>0.10</td><td>00 - 09</td></tr>
<tr><td>2 min</td><td>0.20</td><td>0.30</td><td>10 - 29</td></tr>
<tr><td>3 min</td><td>0.33</td><td>0.63</td><td>30 - 62</td></tr>
<tr><td>4 min</td><td>0.22</td><td>0.85</td><td>63 - 84</td></tr>
<tr><td>5 min</td><td>0.10</td><td>0.95</td><td>85 - 94</td></tr>
<tr><td>6 min</td><td>0.05</td><td>1.00</td><td>95 - 99</td></tr>
</table></span><span class="worked-note">Two checks worth showing: each distribution sums to 1.00 (so the last block ends at 99), and each block is 100 &#215; the probability - 0.23 &#8594; 23 numbers (00-22), 0.33 &#8594; 33 numbers (30-62).</span></li>

<li><span class="worked-calc"><strong>Step 2 - trace the 15 customers.</strong> The paper supplies no random digits, so they must come from a random-number table; the two streams printed in the givens are the ones used below, so every row can be re-derived. Any other block gives a different - equally valid - run, because this is one replication of a stochastic system.</span>

<table>

<tr><th>#</th><th>Random digit</th><th>IAT</th><th>Random digit</th><th>ST</th><th>A&#7522; arrives</th><th>S&#7522; starts</th><th>W&#7522; waits</th><th>D&#7522; departs</th><th>T&#7522; in system</th></tr>

<tr><td>1</td><td>62</td><td>3</td><td>12</td><td>2</td><td>3</td><td>3</td><td>0</td><td>5</td><td>2</td></tr>

<tr><td>2</td><td>17</td><td>1</td><td>58</td><td>3</td><td>4</td><td>5</td><td>1</td><td>8</td><td>4</td></tr>

<tr><td>3</td><td>84</td><td>3</td><td>34</td><td>3</td><td>7</td><td>8</td><td>1</td><td>11</td><td>4</td></tr>

<tr><td>4</td><td>41</td><td>2</td><td>05</td><td>1</td><td>9</td><td>11</td><td>2</td><td>12</td><td>3</td></tr>

<tr><td>5</td><td>95</td><td>4</td><td>81</td><td>4</td><td>13</td><td>13</td><td>0</td><td>17</td><td>4</td></tr>

<tr><td>6</td><td>28</td><td>2</td><td>46</td><td>3</td><td>15</td><td>17</td><td>2</td><td>20</td><td>5</td></tr>

<tr><td>7</td><td>73</td><td>3</td><td>27</td><td>2</td><td>18</td><td>20</td><td>2</td><td>22</td><td>4</td></tr>

<tr><td>8</td><td>06</td><td>1</td><td>69</td><td>4</td><td>19</td><td>22</td><td>3</td><td>26</td><td>7</td></tr>

<tr><td>9</td><td>55</td><td>2</td><td>38</td><td>3</td><td>21</td><td>26</td><td>5</td><td>29</td><td>8</td></tr>

<tr><td>10</td><td>39</td><td>2</td><td>93</td><td>5</td><td>23</td><td>29</td><td>6</td><td>34</td><td>11</td></tr>

<tr><td>11</td><td>88</td><td>4</td><td>15</td><td>2</td><td>27</td><td>34</td><td>7</td><td>36</td><td>9</td></tr>

<tr><td>12</td><td>12</td><td>1</td><td>72</td><td>4</td><td>28</td><td>36</td><td>8</td><td>40</td><td>12</td></tr>

<tr><td>13</td><td>67</td><td>3</td><td>49</td><td>3</td><td>31</td><td>40</td><td>9</td><td>43</td><td>12</td></tr>

<tr><td>14</td><td>24</td><td>2</td><td>08</td><td>1</td><td>33</td><td>43</td><td>10</td><td>44</td><td>11</td></tr>

<tr><td>15</td><td>91</td><td>4</td><td>64</td><td>4</td><td>37</td><td>44</td><td>7</td><td>48</td><td>11</td></tr>

<tr><td colspan="7"><strong>Totals</strong></td><td><strong>63</strong></td><td></td><td><strong>107</strong></td></tr>

</table><span class="worked-note">Row 2: the digit 17 lies in 00-22, so this customer arrives 1 min after customer 1, at t = 4; but the librarian is busy until t = 5, so service starts at 5 and the customer waits 1 min. Follow the wait column down - 0, 1, 1, 2, 0, 2, 2, 3, 5, 6, 7, 8, 9, 10, 7 - it builds up and never recovers, the first sign that one librarian is not enough.</span></li>

<li><span class="worked-calc">Average waiting time:

W&#772; = &#931;W&#7522; / n = 63 / 15 = <strong>4.2 min</strong></span></li>

<li><span class="worked-calc">Average time in the system:

T&#772; = &#931;T&#7522; / n = 107 / 15 = <strong>7.13 min</strong>

Cross-check on the means: T&#772; = W&#772; + mean service time = 4.2 + 44/15 = 4.2 + 2.93 = 7.13 min &#10004;</span><span class="worked-note">Always cross-check with T&#772; = W&#772; + mean service time - if the two do not agree there is an arithmetic slip in the table.</span></li>

<li><span class="worked-calc">Probability that the librarian is busy.

Total busy time = &#931; service times = 2+3+3+1+4+3+2+4+3+5+2+4+3+1+4 = 44 min

Run length = t = 0 to the last departure at t = 48 = 48 min

P(busy) = 44 / 48 = 0.917 &#8776; <strong>91.7 %</strong></span><span class="worked-note">For a single server P(busy) is the utilisation, busy time / run length. The librarian is idle only for the first 3 min and for the 1 min between t = 12 and t = 13, so the sum of the service times must equal the busy span - a useful check.</span></li>

<li><span class="worked-calc"><strong>Step 3 - does one librarian cope?</strong> Replace each distribution by its mean; this is the route the class notes actually write out.

mean inter-arrival time A = 1(0.23) + 2(0.37) + 3(0.25) + 4(0.15) = <strong>2.32 min</strong> &#8594; &#955; = 1/2.32 = <strong>0.431 customers/min</strong>

mean service time S = 1(0.10) + 2(0.20) + 3(0.33) + 4(0.22) + 5(0.10) + 6(0.05) = <strong>3.17 min</strong>

&#961; = &#955;S = 0.431 &#215; 3.17 = <strong>1.366 &gt; 1</strong>, so arrivals are faster than one librarian can serve and the queue has no steady state.

Wq = &#955;S&#178; / 2(1 &#8722; &#955;S) = 4.331 / (2 &#215; &#8722;0.366) = <strong>&#8722;5.91 min</strong>

Ws = Wq + S = &#8722;5.91 + 3.17 = <strong>&#8722;2.74 min</strong>

P(server busy) = &#955;S = <strong>1.37</strong> - not a probability at all, because it exceeds 100 %</span><span class="worked-note">These are the notes' numbers, and the negative values are the message: they are what the waiting-time formulas produce once &#961; &gt; 1. Read them as "the system is overloaded", never as waiting times.</span></li>

</ol>

<p class="worked-result"><strong>Average waiting time 4.2 min&nbsp;·&nbsp;average time in system 7.13 min&nbsp;·&nbsp;P(librarian busy) = 91.7 %&nbsp;·&nbsp;mean-rate check &#961; = 1.37, so one librarian cannot cope</strong></p>

</div>

<div class="concept-box important">
<h4>The negative figures are the point, not a mistake</h4>
<p>&#961; = &#955;S = 1.37 means customers arrive faster than one librarian can serve them, so the queue has no steady state and no formula can hand out a waiting time. The negative Wq and the P(busy) of 1.37 are the arithmetic saying the model has run out of validity, and the trace above says the same thing: the waits climb 0 &#8594; 10 min and never come back down.</p>
<ul>
<li><strong>A probability can never exceed 1.</strong> Quote P(busy) = 1.37 as 'over 100 %, therefore the system is unstable', never as an answer.</li>
<li><strong>State which Wq formula you used.</strong> The notes' form &#955;S&#178; / 2(1 &#8722; &#955;S) gives &#8722;5.91 min; the M/M/1 form &#955; / [&#956;(&#956; &#8722; &#955;)] with &#956; = 1/3.17 = 0.315 gives &#8722;11.82 min. Both are negative, so writing the formula down is what tells the marker which one you intended.</li>
<li><strong>15 customers is too short a run to expose &#961; &gt; 1.</strong> The replication above averaged only a 4.2 min wait because its digit block happened to draw slower arrivals (mean 37/15 = 2.47 min against the expected 2.32) and shorter service (mean 44/15 = 2.93 min against 3.17). That is exactly why the mean-rate check is worth doing next to the trace.</li>
<li><strong>The design conclusion:</strong> a second librarian, or a faster counter, is needed. The simulation has answered the staffing question, not just produced averages.</li>
</ul>
</div>

<p><strong>Notes for a full-mark answer:</strong> show the interval table first (it is fixed by the distributions the question gives), then the recurrence, then the trace row by row, then the three measures with the arithmetic visible. State the queue discipline (FIFO) and that arrivals are served in order; state that the digits came from a random-number table and name it; and finish with the mean-rate check and the &#961; &gt; 1 warning. A real study would repeat the run many times and report each measure as a mean with a confidence interval, which is the subject of Chapter 7.</p>`}
]
};

;
/* ch5.js */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS[5] = {
learn: `
<h2>5.1 Model Building</h2>
<p>Model building is the process of creating a simulation model that accurately represents the real-world system.</p>
<h3>Steps of Model Building</h3>
<ol>
<li><strong>Observe the real system:</strong> Study interactions among components, collect data on their behavior. But observation alone seldom yields sufficient understanding.</li>
<li><strong>Question individuals:</strong> Operators, technicians, repair/maintenance personnel, engineers, supervisors, and managers — collect their experience and domain knowledge.</li>
<li><strong>Construct a conceptual model:</strong> Based on assumptions about components and structure. Identify:
  <ul>
  <li>Assumptions of system components</li>
  <li>Structure assumptions (interactions between components)</li>
  <li>Input parameters and data assumptions</li>
  </ul>
</li>
<li><strong>Construct an operational model:</strong> Use simulation software or programming language. Incorporate the conceptual assumptions into the tool being used.</li>
</ol>

<h3>Model Building Diagram</h3>
<div class="concept-box">
<h4>Three-Level Architecture</h4>
<p><strong>Real System</strong> → (Conceptual Validation) → <strong>Conceptual Model</strong> → (Model Verification) → <strong>Operational Model</strong></p>
<p>And: <strong>Operational Model</strong> → (Calibration & Validation) → <strong>Real System</strong></p>
</div>

<figure class="figure-wrap">

<svg class="figure wide" viewBox="0 0 700 420" role="img" aria-label="Triangle of three levels. The real system at the top. Comparing it with the conceptual model is conceptual validation. The conceptual model at the bottom left is turned into the operational model by model verification. Calibration and validation compares the operational model back with the real system.">

<defs><marker id="fg5a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>

<rect class="fig-node vio" x="250" y="30" width="200" height="56" rx="10"/>
<text class="fig-t" x="350" y="56">Real system</text>
<text class="fig-t sm" x="350" y="74">the thing being studied</text>

<rect class="fig-node pri" x="40" y="290" width="220" height="56" rx="10"/>
<text class="fig-t" x="150" y="316">Conceptual model</text>
<text class="fig-t sm" x="150" y="334">assumptions and structure</text>

<rect class="fig-node sec" x="440" y="290" width="220" height="56" rx="10"/>
<text class="fig-t" x="550" y="316">Operational model</text>
<text class="fig-t sm" x="550" y="334">the program that runs</text>

<path class="fig-edge pri" d="M300,86 L190,286" marker-end="url(#fg5a)"/>
<text class="fig-t sm" x="138" y="186">Conceptual</text>
<text class="fig-t sm" x="138" y="202">validation</text>

<path class="fig-edge" d="M260,318 H434" marker-end="url(#fg5a)"/>
<text class="fig-t sm" x="350" y="306">Model verification</text>

<path class="fig-edge sec" d="M600,290 L440,88" marker-end="url(#fg5a)"/>
<text class="fig-t sm" x="620" y="186">Calibration &amp;</text>
<text class="fig-t sm" x="620" y="202">validation</text>

<text class="fig-t sm start" x="40" y="378">Verification  “is the model built correctly?”  compares conceptual ↔ operational.</text>
<text class="fig-t sm start" x="40" y="396">Validation  “is it the correct model?”  compares operational ↔ real system.</text>

</svg>

<figcaption>Fig 5.1 — The three levels and the three comparisons. Each arrow is one named activity, and the names are what the question asks for: <strong>conceptual validation</strong> (real system ↔ conceptual model), <strong>model verification</strong> (conceptual ↔ operational), and <strong>calibration &amp; validation</strong> (operational ↔ real system). Getting the three pairs the wrong way round is the usual way to lose the marks. <button class="page-chip" type="button" data-page="n1p50">n1 p50</button></figcaption>

</figure>

<h2>5.2 Verification & Validation</h2>
<div class="concept-box important">
<h4>Key Distinction (Very Important for Exams!)</h4>
<p><strong>Verification:</strong> "Are we building the model <em>correctly</em>?" (Correct I/P → Correct O/P)</p>
<p><strong>Validation:</strong> "Are we building the <em>correct</em> model?" (Does model match real world?)</p>
</div>

<table class="comparison-table">
<tr><th>Feature</th><th>Verification</th><th>Validation</th></tr>
<tr><td><strong>Question</strong></td><td>Is the model built correctly?</td><td>Is the correct model built?</td></tr>
<tr><td><strong>Compares</strong></td><td>Conceptual model vs Operational model</td><td>Operational model vs Real system</td></tr>
<tr><td><strong>Focus</strong></td><td>Code correctness, logic errors</td><td>Real-world accuracy, predictive power</td></tr>
<tr><td><strong>Method</strong></td><td>Testing, debugging, code review</td><td>Calibration, comparison with real data</td></tr>
</table>

<h2>5.3 Verification of Simulation Models</h2>
<p>Verification tests whether the model is correctly implemented in simulation software. Key considerations:</p>
<ol>
<li>The operational model should be checked by <strong>someone other than the developer</strong>, preferably an expert in simulation software</li>
<li>Make a <strong>flow diagram</strong> of all logically possible actions the system can perform when an event occurs</li>
<li>Closely <strong>examine the output</strong> for a variety of input sets</li>
<li>Have the operational model <strong>print input parameters</strong> when simulation ends</li>
<li>Make the operational model as <strong>self-documenting</strong> as possible</li>
<li>Verify that <strong>animated operational model</strong> imitates the actual system</li>
<li>Use a <strong>debugger</strong> during simulation model building</li>
<li><strong>Graphical interfaces</strong> are recommended for visualization</li>
</ol>

<h3>Three Classes of Verification Techniques</h3>
<ol>
<li><strong>Finding deficiencies in the model design</strong> — walk through the conceptual model and the code with someone who knows the system, looking for logic that cannot occur in reality.</li>
<li><strong>Model testing with known inputs</strong> — run the model with inputs whose correct output can be worked out by hand, then compare. This is the single most convincing verification evidence.</li>
<li><strong>Determining whether the model is internally consistent</strong> — no contradiction between two parts of the code, and the module interfaces match the conceptual model.</li>
</ol>

<h3>Static vs Dynamic Verification</h3>
<table>
<tr><th>Static (no execution)</th><th>Dynamic (model is run)</th></tr>
<tr><td>Structured walkthroughs of the conceptual model</td><td>Debugging with a debugger / trace facility</td></tr>
<tr><td>Code review by an expert other than the author</td><td>Printing input parameters and intermediate state at run time</td></tr>
<tr><td>Flow diagrams of every logically possible event action</td><td>Comparing output for a variety of input sets</td></tr>
<tr><td>Checking that the code is self-documenting</td><td>Animated operational model vs the real system</td></tr>
</table>

<h3>Additional Checks: Degenerate, Extreme-Condition and Continuity Tests</h3>
<div class="concept-box">
<h4>Degenerate Tests</h4>
<p>Feed the model input values that make its behaviour analytically known and see whether the output matches. Example: set the arrival rate equal to zero in a queuing model — the queue length must stay at zero for the whole run. Example: make every service time identical — the output must stop being random.</p>
</div>
<div class="concept-box">
<h4>Extreme-Condition Tests</h4>
<p>Push the model into the extreme ranges of the input variables to confirm that it still behaves reasonably, and that it fails gracefully outside the range for which it was built. Example: an arrival rate so high that the queue grows without bound — the model should show the queue growing steadily, not produce nonsense or crash.</p>
</div>
<div class="concept-box">
<h4>Continuity Test</h4>
<p>Change an input variable slightly and confirm the output also changes slightly. A large jump in the output for a tiny change in the input is a symptom of a coding error. Example: raising the arrival rate from 4.9 to 5.0 per hour must not change the average waiting time from 10 minutes to 500 minutes.</p>
</div>
<div class="concept-box warn">
<h4>Trace and Operational Graphics</h4>
<p>A <strong>trace</strong> is a time-stamped log of the state, the event list and the statistics as each event executes; reading it exposes errors that no amount of output inspection would reveal. <strong>Operational graphics</strong> (animation, dynamic status displays) let an observer watch the modelled system behave and spot behaviour that is structurally wrong.</p>
<p>Note: some textbooks group degenerate, extreme-condition and continuity tests under validation rather than verification. The tests themselves are identical — only the label differs, so answer with the definitions above and say which grouping you are using.</p>
</div>

<h2>5.4 Calibration & Validation of Models</h2>
<h3>Calibration</h3>
<p><strong>Calibration</strong> is the process of comparing the model with the real-world system and <strong>adjusting parameters</strong> so that the model output matches real-world data. It's an iterative process of parameter tuning.</p>

<h3>Validation Process (Naylor & Finger's 3 Steps)</h3>
<div class="concept-box">
<h4>Three Steps for Model Validation</h4>
<ol>
<li><strong>High Face Validity:</strong> The model should appear reasonable to users and domain experts. Involve potential users in model construction for realism.</li>
<li><strong>Validate Model Assumptions:</strong>
  <ul>
  <li><em>Structural Assumptions:</em> Components and how the system operates (e.g., one queue vs many, FCFS vs priority)</li>
  <li><em>Data Assumptions:</em> Statistical analysis of input/output parameters (e.g., inter-arrival times, service times)</li>
  </ul>
</li>
<li><strong>Validate I/O Transformation:</strong> Compare model output with real system output. The model should make accurate predictions for the range of input data sets of interest.</li>
</ol>
</div>

<h3>Sensitivity Analysis for Validation</h3>
<p>Check model validity by testing if it responds logically to changes:</p>
<div class="example-box">
<h4>Example</h4>
<p>In a queuing system: if arrival rate increases → the queue length and waiting time should also increase. If the model doesn't show this behavior, it may not be valid.</p>
</div>

<h3>Iterative Validation Process</h3>
<p>Validation is iterative — compare, revise, repeat:</p>
<ol>
<li><strong>Initial Model</strong> → compare to reality → <strong>Revise</strong></li>
<li><strong>First Revised Model</strong> → compare to reality → <strong>Revise</strong></li>
<li><strong>Second Revised Model</strong> → compare to reality → Continue until satisfactory</li>
</ol>
<p>Each revision improves the model's accuracy until it adequately represents the real system for the intended purpose.</p>

<h3>Three Ways to Validate the Input–Output Transformation</h3>
<ol>
<li><strong>Prediction of the real system (strongest).</strong> Use the model to predict the performance of the system under a new set of conditions, then run the real system and compare. Predictive validation is the most convincing evidence of validity.</li>
<li><strong>Historical data validation.</strong> Drive the model with input data recorded from the real system and compare the model's output with the output the real system actually produced for the same period.</li>
<li><strong>The Turing test.</strong> Ask people who know the system well to discriminate between the model's output and the real system's output. If the expert cannot reliably tell them apart, the model is said to possess sufficient validity for the purpose.</li>
</ol>
<div class="concept-box">
<h4>The Turing Test in Simulation</h4>
<p>Two forms are used:</p>
<ol>
<li><strong>Interactive Turing test</strong> — an expert interacts with the model (or its animation) without knowing which system is behind the interface.</li>
<li><strong>Retrospective Turing test</strong> — the expert is given printed output of the model and of the real system, in random order, and asked to identify which is which.</li>
</ol>
<p>The test is subjective, so it is used together with objective statistical comparisons, never alone.</p>
</div>

<h3>Objective vs Subjective Validation</h3>
<table class="comparison-table">
<tr><th>Subjective</th><th>Objective</th></tr>
<tr><td>Face validity by experts and users</td><td>Statistical comparison of model output with system output</td></tr>
<tr><td>Turing test</td><td>Confidence intervals, hypothesis tests, K–S and chi-square comparisons</td></tr>
<tr><td>Review of the assumptions document</td><td>Time-series methods — cross-correlation, spectral analysis, Theil's inequality coefficient</td></tr>
</table>

<h3>Statistical Methods for Comparing Model and System Output</h3>
<ol>
<li><strong>Graphical comparison</strong> — plot the model output and the system output (or their trend lines) on the same axes; a close match over time is supporting evidence.</li>
<li><strong>Confidence intervals</strong> — build a confidence interval for the difference between the model mean and the system mean; if it contains zero, the difference is not significant.</li>
<li><strong>Hypothesis tests for means</strong> — the two-sample t test compares the mean of the model output with the mean of the real-system output.</li>
<li><strong>Hypothesis tests for distributions</strong> — the two-sample chi-square test or the two-sample Kolmogorov–Smirnov test compares the whole distribution of model output with that of the system (see the K–S test in Chapter 6).</li>
<li><strong>Change detection</strong> — two independent samples of model output (different random numbers) are checked to ensure that the model itself is not drifting.</li>
</ol>

<h3>Sargent's Model Confidence Levels</h3>
<table>
<tr><th>Level</th><th>Meaning</th></tr>
<tr><td><strong>0</strong></td><td>The model is not validated — clearly inappropriate or based on unverified assumptions.</td></tr>
<tr><td><strong>1</strong></td><td>Validation has been performed by people knowledgeable about the system (face validity) — useful but weak.</td></tr>
<tr><td><strong>2</strong></td><td>Extensive validation of the assumptions and of the input-output transformation has been carried out.</td></tr>
<tr><td><strong>3</strong></td><td>The model gives acceptable results for a wide variety of test conditions and is accepted for the intended purpose. This is the target of a good simulation study.</td></tr>
</table>
<div class="concept-box warn">
<h4>Provenance of this table and of Theil's coefficient</h4>
<p>Neither the model-confidence ladder above nor <strong>Theil's inequality coefficient</strong> (named in the subjective/objective table earlier on this page, and in the model-building answer on the Past Questions tab) appears in the class notes (n1 p48–p53), the old question papers or the question bank. Both are standard validation literature added as extra context, so do not quote them as if the notes stated them. What <em>is</em> on record — and therefore examinable — is the Naylor &amp; Finger three-step process above and the verification / validation / calibration distinction in §5.2–§5.4.</p>
</div>

<h3>Why Validation is Difficult — Sources of Invalidity</h3>
<ul>
<li><strong>Erroneous assumptions</strong> about the structure of the system or about the input distributions.</li>
<li><strong>Lack of knowledge</strong> about the real system's behaviour, so the model is built on guesswork.</li>
<li><strong>Inappropriate level of model detail</strong> — too coarse to capture the behaviour that matters, or too detailed to be estimated reliably.</li>
<li><strong>Poor data collection</strong> — the recorded data may itself be biased or measured incorrectly.</li>
<li><strong>Misinterpretation of the results</strong> — the model may be valid but the conclusions drawn from it are not.</li>
<li><strong>Cost and time</strong> — full validation is expensive, so a model is usually validated only for the specific purpose it was built for.</li>
</ul>

<h3>Putting It Together</h3>
<div class="concept-box">
<h4>Verification vs Calibration vs Validation</h4>
<table>
<tr><th>Term</th><th>Question answered</th><th>Compared</th></tr>
<tr><td><strong>Conceptual validation</strong></td><td>Is the model theory sound?</td><td>Real system ↔ Conceptual model</td></tr>
<tr><td><strong>Verification</strong></td><td>Was the model built correctly?</td><td>Conceptual model ↔ Operational model</td></tr>
<tr><td><strong>Calibration</strong></td><td>Which parameter values make the model match reality?</td><td>Operational model ↔ Real system (parameter tuning)</td></tr>
<tr><td><strong>Validation</strong></td><td>Was the correct model built?</td><td>Operational model ↔ Real system (overall accuracy)</td></tr>
</table>
<p>All four run iteratively until the model is accepted at confidence level 3 for its intended purpose, and the assumptions and validation evidence are then written up in the assumptions document and the validation document.</p>
</div>
`,

quiz: [
  {q:"Verification asks the question:", options:["Is the correct model built?","Are we building the model correctly?","Does the model predict the future?","Is the model cost-effective?"], answer:1, explanation:"Verification = 'Are we building the model correctly?' It checks if the conceptual model is correctly implemented in code."},
  {q:"Validation compares:", options:["Conceptual model vs Operational model","Operational model vs Real system","Source code vs Documentation","Two different models"], answer:1, explanation:"Validation compares the operational (computerized) model against the real-world system to check accuracy."},
  {q:"Calibration involves:", options:["Writing code","Adjusting model parameters to match real data","Deleting the model","Increasing simulation speed"], answer:1, explanation:"Calibration is the process of comparing model with real world and adjusting parameters until model output matches reality."},
  {q:"Who proposed the 3-step validation process?", options:["Von Neumann","Kendall","Naylor & Finger","Gordon"], answer:2, explanation:"Naylor and Finger proposed the 3 steps: 1) High face validity, 2) Validate assumptions, 3) Validate I/O transformation."},
  {q:"'High face validity' means:", options:["The model looks good visually","The model appears reasonable to knowledgeable users","The model runs fast","The model has many features"], answer:1, explanation:"High face validity means the model should appear reasonable to users and domain experts who are knowledgeable about the system."},
  {q:"Structural assumptions in a queuing model include:", options:["Inter-arrival times","One queue vs many queues, FCFS vs priority","Service time distribution","Number of random numbers needed"], answer:1, explanation:"Structural assumptions describe the components and how the system operates — e.g., queue arrangement, service discipline."},
  {q:"Data assumptions involve:", options:["System architecture","Statistical analysis of I/O parameters","Hardware requirements","Network topology"], answer:1, explanation:"Data assumptions involve statistical analysis of input and output parameters like inter-arrival times and service times."},
  {q:"The verification process should be done by:", options:["The developer alone","Someone other than the developer","The customer","No one — it's automatic"], answer:1, explanation:"The operational model should be checked by someone other than the developer, preferably an expert in simulation software."},
  {q:"Sensitivity analysis for validation checks if:", options:["The model is fast enough","The model responds logically to input changes","The code compiles","The model uses random numbers"], answer:1, explanation:"Sensitivity analysis checks if the model responds logically — e.g., increasing arrival rate should increase queue length."},
  {q:"The model building process starts with:", options:["Writing code","Observing the real system","Running simulations","Publishing results"], answer:1, explanation:"Step 1 of model building: Observe the real system and interactions among components, collect data on their behavior."},
  {q:"Which of these is a verification technique rather than a validation technique?", options:["Historical data validation","Turing test","Tracing the event list with known inputs","Face validity review by experts"], answer:2, explanation:"Tracing/debugging with known inputs checks that the code implements the conceptual model correctly — that is verification. The other three compare the model with the real system, which is validation."},
  {q:"The Turing test is used to:", options:["Verify that the code compiles","Validate a model by asking experts to distinguish model output from real system output","Test the speed of the simulation","Generate random numbers"], answer:1, explanation:"In the Turing test, people knowledgeable about the system try to discriminate between the model's output and the real system's output. If they cannot, the model is accepted as sufficiently valid."},
  {q:"A degenerate test on a queuing simulation would be:", options:["Setting the arrival rate to zero and checking the queue stays empty","Running the model for 10 years","Adding more random numbers","Removing the animation"], answer:0, explanation:"Degenerate tests feed input values for which the behaviour is analytically known — with zero arrivals the queue must remain at zero throughout the run."},
  {q:"Sargent's model confidence level 0 means:", options:["The model gives acceptable results for a wide variety of conditions","The model has been validated only by experts (face validity)","The model is not validated and is clearly inappropriate","The model has been verified but not calibrated"], answer:2, explanation:"Level 0 = not validated; level 1 = face validity only; level 2 = extensive validation of assumptions and I/O transformation; level 3 = acceptable results across many test conditions."},
  {q:"An extreme-condition test checks that the model:", options:["Produces the same output for every run","Behaves reasonably in the extreme ranges of its input variables","Runs faster than the real system","Uses no random numbers"], answer:1, explanation:"Extreme-condition tests push input variables to their limits to confirm the model behaves sensibly and fails gracefully outside the range it was built for."}
],

past: [
  {year:"2025 M", marks:"4", repeats:1, q:"Differentiate between verification and validation of simulation models.",
   answer:`<h4>Answer</h4>
<table>
<tr><th>Feature</th><th>Verification</th><th>Validation</th></tr>
<tr><td><strong>Definition</strong></td><td>"Building the model correctly"</td><td>"Building the correct model"</td></tr>
<tr><td><strong>Question</strong></td><td>Does the code correctly implement the conceptual model?</td><td>Does the model accurately represent the real system?</td></tr>
<tr><td><strong>Compares</strong></td><td>Conceptual model vs Operational (computerized) model</td><td>Operational model vs Real-world system</td></tr>
<tr><td><strong>Focus</strong></td><td>Internal correctness — logic errors, bugs, coding mistakes</td><td>External accuracy — real-world fidelity, predictive power</td></tr>
<tr><td><strong>Methods</strong></td><td>Debugging, code review, testing with known inputs, flow diagrams, animation</td><td>Calibration, comparison with real data, sensitivity analysis, face validity</td></tr>
<tr><td><strong>Example</strong></td><td>Checking if arrival process code correctly generates Poisson distributed arrivals</td><td>Comparing simulated average wait times with actual measured wait times in the real bank</td></tr>
</table>
<p><strong>Key relationship:</strong> Verification ensures correctness of implementation. Validation ensures correctness of the model itself. Both are necessary — a verified but invalid model is useless, and an unverified valid concept is buggy.</p>`},
  {year:"General", marks:"10", repeats:1, q:"Explain model building, verification, and validation with diagram.",
   answer:`<h4>Answer</h4>
<p><strong>Model Building Steps:</strong></p>
<ol>
<li><strong>Observe</strong> the real system, collect data</li>
<li><strong>Question</strong> domain experts (operators, engineers, managers)</li>
<li><strong>Construct conceptual model</strong> with assumptions (component, structure, data)</li>
<li><strong>Construct operational model</strong> in simulation software</li>
</ol>
<p><strong>Diagram:</strong> the three levels and the three comparisons the marks are awarded for:</p>
<figure class="figure-wrap">
<svg class="figure wide" viewBox="0 0 700 420" role="img" aria-label="Triangle of three levels. The real system at the top. Comparing it with the conceptual model is conceptual validation. The conceptual model at the bottom left is turned into the operational model by model verification. Calibration and validation compares the operational model back with the real system.">
<defs><marker id="fg5b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>
<rect class="fig-node vio" x="250" y="30" width="200" height="56" rx="10"/>
<text class="fig-t" x="350" y="56">Real system</text>
<text class="fig-t sm" x="350" y="74">the thing being studied</text>
<rect class="fig-node pri" x="40" y="290" width="220" height="56" rx="10"/>
<text class="fig-t" x="150" y="316">Conceptual model</text>
<text class="fig-t sm" x="150" y="334">assumptions and structure</text>
<rect class="fig-node sec" x="440" y="290" width="220" height="56" rx="10"/>
<text class="fig-t" x="550" y="316">Operational model</text>
<text class="fig-t sm" x="550" y="334">the program that runs</text>
<path class="fig-edge pri" d="M300,86 L190,286" marker-end="url(#fg5b)"/>
<text class="fig-t sm" x="138" y="186">Conceptual</text>
<text class="fig-t sm" x="138" y="202">validation</text>
<path class="fig-edge" d="M260,318 H434" marker-end="url(#fg5b)"/>
<text class="fig-t sm" x="350" y="306">Model verification</text>
<path class="fig-edge sec" d="M600,290 L440,88" marker-end="url(#fg5b)"/>
<text class="fig-t sm" x="620" y="186">Calibration &amp;</text>
<text class="fig-t sm" x="620" y="202">validation</text>
<text class="fig-t sm start" x="40" y="378">Verification  “is the model built correctly?”  compares conceptual ↔ operational.</text>
<text class="fig-t sm start" x="40" y="396">Validation  “is it the correct model?”  compares operational ↔ real system.</text>
</svg>
<figcaption>Fig 5.1 — The three levels and the three comparisons. Each arrow is one named activity, and the names are what the question asks for: <strong>conceptual validation</strong> (real system ↔ conceptual model), <strong>model verification</strong> (conceptual ↔ operational), and <strong>calibration &amp; validation</strong> (operational ↔ real system). Getting the three pairs the wrong way round is the usual way to lose the marks. <button class="page-chip" type="button" data-page="n1p50">n1 p50</button></figcaption>
</figure>
<ul>
<li><strong>Conceptual Validation:</strong> Real System ↔ Conceptual Model</li>
<li><strong>Model Verification:</strong> Conceptual Model ↔ Operational Model</li>
<li><strong>Calibration & Validation:</strong> Operational Model ↔ Real System</li>
</ul>
<p><strong>Verification</strong> = Building the model correctly (code implements the concept)</p>
<p><strong>Validation</strong> = Building the correct model (model matches reality)</p>
<p><strong>Naylor & Finger's 3 Steps:</strong></p>
<ol>
<li>Build model with high face validity (reasonable to experts)</li>
<li>Validate model assumptions (structural + data)</li>
<li>Validate I/O transformation (compare outputs with real system)</li>
</ol>
<p><strong>Iterative Process:</strong> Initial Model → Compare → Revise → First Revised Model → Compare → Revise → Continue until satisfactory.</p>`},
  {year:"General", marks:"5", repeats:1, q:"Explain the various verification techniques used for a simulation model.",
   answer:`<h4>Answer</h4>
<p><strong>Verification</strong> asks "Was the model built correctly?" — does the operational (computerised) model faithfully implement the conceptual model? The standard techniques are:</p>
<h4>1. Checks on the model design</h4>
<ul>
<li>Have the operational model checked by <strong>someone other than the developer</strong>, preferably an expert in simulation software.</li>
<li>Draw a <strong>flow diagram</strong> of every logically possible action the system can perform when each event occurs.</li>
<li>Make the operational model as <strong>self-documenting</strong> as possible.</li>
</ul>
<h4>2. Model testing with known inputs</h4>
<ul>
<li>Run the model with inputs whose correct output can be computed by hand, then compare.</li>
<li>Examine the <strong>output for a variety of input sets</strong> and confirm it is sensible.</li>
<li>Have the model <strong>print input parameters</strong> at the end of the run, so the run can be reproduced.</li>
</ul>
<h4>3. Internal consistency</h4>
<ul>
<li>Use a <strong>debugger</strong> while building and running the model.</li>
<li>Use <strong>graphical interfaces / animation</strong> so the behaviour can be watched.</li>
</ul>
<h4>4. Special verification tests</h4>
<table>
<tr><th>Technique</th><th>What it does</th></tr>
<tr><td><strong>Degenerate tests</strong></td><td>Feed inputs whose result is analytically known (zero arrival rate → empty queue).</td></tr>
<tr><td><strong>Extreme-condition tests</strong></td><td>Push inputs to their limits and confirm the model still behaves reasonably.</td></tr>
<tr><td><strong>Continuity test</strong></td><td>A tiny change in an input must produce a tiny change in the output — a large jump indicates a coding error.</td></tr>
<tr><td><strong>Trace / operational graphics</strong></td><td>Log the state and event list as each event executes, or animate the model, to expose structural errors.</td></tr>
</table>
<p><strong>Note:</strong> some textbooks group the degenerate, extreme-condition and continuity tests under validation. State which grouping you are using and give the same definitions.</p>`},
  {year:"General", marks:"7", repeats:1, q:"Explain the approaches used for validating a simulation model. What is the Turing test?",
   answer:`<h4>Answer</h4>
<p><strong>Validation</strong> asks "Was the correct model built?" — does the model, as a whole, represent the real system accurately enough for its intended purpose?</p>
<h4>1. Naylor &amp; Finger's three-step approach</h4>
<ol>
<li><strong>Build with high face validity</strong> — involve users and domain experts so the model appears reasonable to people who know the system.</li>
<li><strong>Validate the model assumptions</strong> — structural assumptions (one queue vs many, FCFS vs priority) and data assumptions (statistical analysis of inter-arrival and service times).</li>
<li><strong>Validate the input–output transformation</strong> — compare model output with real-system output over the range of input data of interest.</li>
</ol>
<h4>2. Three ways to validate the input–output transformation</h4>
<ul>
<li><strong>Predictive validation (strongest):</strong> use the model to predict the system's performance under new conditions, then run the real system and compare.</li>
<li><strong>Historical data validation:</strong> drive the model with recorded real input data and compare its output with what the real system actually produced.</li>
<li><strong>Turing test:</strong> ask knowledge people to distinguish model output from real-system output.</li>
</ul>
<h4>3. The Turing test</h4>
<p>People who are knowledgeable about the system are asked to discriminate between the output of the model and that of the real system. If they cannot tell them apart reliably, the model possesses sufficient validity for the purpose. Two forms exist: an <strong>interactive</strong> Turing test (the expert interacts with the model or its animation) and a <strong>retrospective</strong> Turing test (the expert is shown printed output of both systems in random order). The test is subjective, so it is always used alongside objective statistical comparisons.</p>
<h4>4. Objective statistical comparison methods</h4>
<ul>
<li><strong>Graphical comparison</strong> of model and system output, or of their trend lines.</li>
<li><strong>Confidence intervals</strong> for the difference between model and system means — if the interval contains zero the difference is not significant.</li>
<li><strong>Two-sample t test</strong> to compare means, and the <strong>two-sample chi-square or Kolmogorov–Smirnov test</strong> to compare whole distributions.</li>
<li><strong>Time-series methods</strong> — cross-correlation, spectral analysis, Theil's inequality coefficient.</li>
</ul>
<h4>5. Sensitivity analysis</h4>
<p>Check that the model responds logically to changes, e.g. in a queuing system a higher arrival rate must increase the queue length and waiting time. If it does not, the model may be invalid.</p>
<h4>6. Model confidence levels (Sargent)</h4>
<p>Level 0 not validated, level 1 validation by people knowledgeable about the system, level 2 extensive validation of assumptions and I/O transformation, level 3 acceptable results for a wide variety of test conditions. A good study targets level 3.</p>`},
  {year:"General", marks:"5", repeats:1, q:"Why is validation of a simulation model difficult? Discuss the sources that can make a model invalid.",
   answer:`<h4>Answer</h4>
<p>Validation is difficult because there is no single test that proves a model correct, the real system may not be available for experimentation, and cost and time limit how much evidence can be collected. Common sources of invalidity are:</p>
<ol>
<li><strong>Erroneous assumptions</strong> — wrong structure, or wrong input distributions (for example assuming exponential service times when they are not).</li>
<li><strong>Lack of knowledge of the real system</strong> — the model is built on guesswork because the system's behaviour is not well understood.</li>
<li><strong>Inappropriate level of model detail</strong> — too coarse to capture the behaviour that matters, or so detailed that its parameters cannot be estimated reliably.</li>
<li><strong>Poor data and data collection</strong> — recorded data may be biased, incomplete, or measured with the wrong instrument; garbage in, garbage out.</li>
<li><strong>Incorrectly modelled distributions</strong> — the fitted input distribution is rejected by goodness-of-fit tests but used anyway.</li>
<li><strong>Misinterpretation of the results</strong> — the model may be valid while the conclusions drawn from it are not.</li>
<li><strong>Cost and time</strong> — exhaustive validation is expensive, so a model is normally validated only for the specific purpose it was built for.</li>
</ol>
<p><strong>Mitigation:</strong> use several independent validation approaches together (face validity, validated assumptions, historical data, predictive validation, Turing tests, statistical comparison), keep an assumptions document and a validation document, and state the confidence level at which the model is accepted.</p>`}
]
};

;
/* ch6.js */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS[6] = {
learn: `
<h2>6.1 Random Numbers</h2>
<p><strong>Random numbers</strong> are numbers that occur in a sequence such that two conditions are met:</p>
<ol>
<li><strong>Uniformity:</strong> Each number is uniformly distributed on (0,1) — every number has equal probability</li>
<li><strong>Independence:</strong> Each number is statistically independent of all others — no detectable pattern</li>
</ol>
<div class="concept-box important">
<h4>Highest Weightage Chapter (12 Marks)</h4>
<p>This is the most important chapter! LCM generation and statistical tests are asked in nearly every exam.</p>
</div>

<h2>6.2 Random Number Tables</h2>
<p>Pre-computed tables of random digits. Numbers are selected from these tables for simulation. However, tables are limited and not practical for large simulations.</p>

<h2>6.3 Pseudo Random Numbers</h2>
<p><strong>Pseudo-random numbers</strong> are generated by a deterministic algorithm but appear random. They are called "pseudo" because they are not truly random — they are produced by a mathematical formula.</p>
<h3>Properties</h3>
<ul>
<li><strong>Fast generation:</strong> Computed quickly by formula</li>
<li><strong>Reproducible:</strong> Same seed produces same sequence (useful for debugging)</li>
<li><strong>Long period:</strong> Sequence repeats after many numbers</li>
<li><strong>Pass statistical tests:</strong> Appear random by all standard tests</li>
</ul>

<h2>6.4 Generation of Random Numbers</h2>
<h3>Linear Congruential Method (LCM) — Most Important!</h3>
<div class="formula-box">X<sub>n+1</sub> = (a × X<sub>n</sub> + c) mod m</div>
<p>where:</p>
<ul>
<li><strong>X₀</strong> = seed (starting value)</li>
<li><strong>a</strong> = multiplier</li>
<li><strong>c</strong> = increment</li>
<li><strong>m</strong> = modulus</li>
</ul>
<p><strong>Mixed Congruential:</strong> c ≠ 0 (has increment)</p>
<p><strong>Multiplicative Congruential:</strong> c = 0 (no increment)</p>

<div class="worked">
<div class="worked-head"><span>LCM — the numbers the 2025 model question gives</span><span class="meta">2025 M · 8 marks</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p05">n2 p05</button></p>
<div class="worked-givens">
<div><span>Seed X₀</span><b>27</b></div>
<div><span>Multiplier a</span><b>17</b></div>
<div><span>Increment c</span><b>43</b></div>
<div><span>Modulus m</span><b>100</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">X₁ = (17 × 27 + 43) mod 100 = 502 mod 100 = 2
R₁ = X₁ / m = 2 / 100 = 0.02</span><span class="worked-note">17 × 27 = 459; 459 + 43 = 502; 502 − 5 × 100 = 2.</span></li>
<li><span class="worked-calc">X₂ = (17 × 2 + 43) mod 100 = 77 mod 100 = 77
R₂ = 77 / 100 = 0.77</span><span class="worked-note">The product is already below m, so the modulus changes nothing.</span></li>
<li><span class="worked-calc">X₃ = (17 × 77 + 43) mod 100 = 1352 mod 100 = 52
R₃ = 52 / 100 = 0.52</span><span class="worked-note">1352 − 13 × 100 = 52.</span></li>
<li><span class="worked-calc">X₄ = (17 × 52 + 43) mod 100 = 927 mod 100 = 27
R₄ = 27 / 100 = 0.27</span><span class="worked-note">927 − 9 × 100 = 27 — this is the seed X₀ again.</span></li>
<li><span class="worked-calc">X₅ = (17 × 27 + 43) mod 100 = 502 mod 100 = 2
R₅ = 2 / 100 = 0.02</span><span class="worked-note">The sequence has closed on itself.</span></li>
</ol>
<div class="worked-result"><span>Five random numbers</span><b>2, 77, 52, 27, 2</b><span>normalized</span><b>0.02, 0.77, 0.52, 0.27, 0.02</b></div>
</div>
<p>The sequence returns to X₀ = 27 after only four steps, so the <strong>period is 4</strong>. It therefore cannot supply more than a handful of values before it starts repeating — which is why these parameters are a demonstration, not a usable generator.</p>

<div class="worked">
<div class="worked-head"><span>LCM — the numbers worked in class</span><span class="meta">Lesson example</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p05">n2 p05</button></p>
<div class="worked-givens">
<div><span>Seed X₀</span><b>30</b></div>
<div><span>Multiplier a</span><b>12</b></div>
<div><span>Increment b</span><b>21</b></div>
<div><span>Modulus m</span><b>100</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">X₁ = (12 × 30 + 21) mod 100 = 381 mod 100 = 81
R₁ = 81 / 100 = 0.81</span></li>
<li><span class="worked-calc">X₂ = (12 × 81 + 21) mod 100 = 993 mod 100 = 93
R₂ = 0.93</span><span class="worked-note">993 − 9 × 100 = 93.</span></li>
<li><span class="worked-calc">X₃ = (12 × 93 + 21) mod 100 = 1137 mod 100 = 37
R₃ = 0.37</span></li>
<li><span class="worked-calc">X₄ = (12 × 37 + 21) mod 100 = 465 mod 100 = 65
R₄ = 0.65</span></li>
<li><span class="worked-calc">X₅ = (12 × 65 + 21) mod 100 = 801 mod 100 = 1
R₅ = 0.01</span></li>
</ol>
<div class="worked-result"><span>Five random numbers</span><b>81, 93, 37, 65, 1</b><span>normalized</span><b>0.81, 0.93, 0.37, 0.65, 0.01</b></div>
</div>

<h3>Multiplicative Congruential Generator — finding the Period</h3>
<p>With c = 0 the generator is <strong>Xₙ₊₁ = (a × Xₙ) mod m</strong>. Because b = 0 the seed can never be produced again by accident, so the period has to be found by generating until <strong>the seed itself reappears</strong> — that is the point at which the whole sequence must repeat. The question below is the one that has been asked the most often (2010 C and 2011 F).</p>
<div class="worked">
<div class="worked-head"><span>Period of a multiplicative CGM — two seeds</span><span class="meta">2010 C · 2011 F</span></div>
<div class="worked-givens">
<div><span>Multiplier a</span><b>13</b></div>
<div><span>Increment b</span><b>0</b></div>
<div><span>Modulus m</span><b>2⁶ = 64</b></div>
<div><span>Seeds X₀</span><b>2 and 4</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">Xₙ₊₁ = (a × Xₙ) mod m = (13 Xₙ) mod 64</span><span class="worked-note">b = 0, so this is the pure multiplicative form.</span></li>
<li><span class="worked-calc">X₀ = 2
X₁ = 13 × 2 = 26 mod 64 = 26
X₂ = 13 × 26 = 338 mod 64 = 18
X₃ = 13 × 18 = 234 mod 64 = 42
X₄ = 13 × 42 = 546 mod 64 = 34
X₅ = 13 × 34 = 442 mod 64 = 58
X₆ = 13 × 58 = 754 mod 64 = 50
X₇ = 13 × 50 = 650 mod 64 = 10
X₈ = 13 × 10 = 130 mod 64 = 2</span><span class="worked-note">Subtract the largest multiple of 64 that fits: 338 − 5 × 64 = 18; 234 − 3 × 64 = 42; 546 − 8 × 64 = 34; 442 − 6 × 64 = 58; 754 − 11 × 64 = 50; 650 − 10 × 64 = 10; 130 − 2 × 64 = 2.</span></li>
<li><span class="worked-calc">X₈ = 2 = X₀  →  the seed has reappeared at step 8
period = 8</span></li>
<li><span class="worked-calc">X₀ = 4
X₁ = 13 × 4 = 52 mod 64 = 52
X₂ = 13 × 52 = 676 mod 64 = 36
X₃ = 13 × 36 = 468 mod 64 = 20
X₄ = 13 × 20 = 260 mod 64 = 4</span><span class="worked-note">676 − 10 × 64 = 36; 468 − 7 × 64 = 20; 260 − 4 × 64 = 4.</span></li>
<li><span class="worked-calc">X₄ = 4 = X₀  →  the seed has reappeared at step 4
period = 4</span></li>
</ol>
<div class="worked-result"><span>Period</span><b>X₀ = 2 → 8</b><span>·</span><b>X₀ = 4 → 4</b></div>
</div>
<div class="concept-box warn">
<h4>Read the Result Carefully</h4>
<p>The period is the number of steps needed to come back to the seed, <em>counting the return itself</em>. With X₀ = 2 the generator produces 26, 18, 42, 34, 58, 50, 10 and then 2 again — so eight steps, and the whole history repeats from there. A different seed gives a different period: <strong>the period belongs to the seed, not just to the parameters</strong>.</p>
</div>

<h3>Does the Generator have Full Period?</h3>
<p>A generator has <strong>full period</strong> only if it can produce every value from 0 to m − 1 before repeating. For the mixed form there is a standard test — <strong>the Hull–Dobell conditions</strong>:</p>
<div class="formula-box">c must be coprime to m  ·  a − 1 must be divisible by every prime factor of m  ·  if 4 | m then 4 | (a − 1)</div>
<div class="worked">
<div class="worked-head"><span>Generate with full period? Check the conditions</span><span class="meta">Lesson example</span></div>
<div class="worked-givens">
<div><span>Multiplier a</span><b>12</b></div>
<div><span>Increment c</span><b>5</b></div>
<div><span>Modulus m</span><b>26</b></div>
<div><span>Seeds X₀</span><b>6 and 7</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">m = 26 = 2 × 13   →   prime factors 2 and 13
a − 1 = 11
11 is not divisible by 2, and not by 13</span><span class="worked-note">The second Hull–Dobell condition already fails, so full period is impossible. Generating the numbers confirms it.</span></li>
<li><span class="worked-calc">X₀ = 6
X₁ = (12 × 6 + 5) mod 26 = 77 mod 26 = 25        R₁ = 25/26 = 0.96
X₂ = (12 × 25 + 5) mod 26 = 305 mod 26 = 19      R₂ = 19/26 = 0.73
X₃ = (12 × 19 + 5) mod 26 = 233 mod 26 = 25      R₃ = 0.96</span><span class="worked-note">77 − 2 × 26 = 25; 305 − 11 × 26 = 19; 233 − 8 × 26 = 25. X₃ = X₁, so the sequence is trapped in the two-value cycle 25 ↔ 19 — it never even returns to the seed.</span></li>
<li><span class="worked-calc">X₀ = 7
X₁ = (12 × 7 + 5) mod 26 = 89 mod 26 = 11        R₁ = 11/26 = 0.42
X₂ = (12 × 11 + 5) mod 26 = 137 mod 26 = 7       R₂ = 7/26 = 0.27</span><span class="worked-note">137 − 5 × 26 = 7 = X₀, the seed again.</span></li>
</ol>
<div class="worked-result"><span>Verdict</span><b>No full period — period 2 for both seeds</b></div>
</div>
<p>Only the numbers 25, 19 (or 7, 11) are ever produced, instead of all 26 values. Round to two decimals for R, or keep the exact fraction — <strong>state which convention you are using</strong>, because 25/26 is 0.96, not 0.95.</p>

<h3>Combined Linear Congruential Method</h3>
<p>One generator with a short period is a weak generator. The <strong>combined</strong> (or composite) method runs two generators side by side and adds their outputs, so the combined sequence only repeats when <em>both</em> do — this is the trick behind most modern generators.</p>
<div class="formula-box">Xₙ₊₁ = (a₁ Xₙ + b₁) mod m₁   ·   Yₙ₊₁ = (a₂ Yₙ + b₂) mod m₂   ·   Zₙ = (Xₙ + Yₙ) mod m,  m = max(m₁, m₂)</div>
<div class="worked">
<div class="worked-head"><span>Combined LCM — combined output Zₙ</span><span class="meta">Lesson example</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p10">n2 p10</button></p>
<div class="worked-givens">
<div><span>a₁, b₁, m₁</span><b>5, 1, 16</b></div>
<div><span>X₀</span><b>1</b></div>
<div><span>a₂, b₂, m₂</span><b>3, 2, 16</b></div>
<div><span>Y₀</span><b>1</b></div>
<div><span>m = max(m₁,m₂)</span><b>16</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">n = 0:  Z₀ = (X₀ + Y₀) mod 16 = (1 + 1) mod 16 = 2
R₀ = Z₀ / m = 2 / 16 = 0.125</span></li>
<li><span class="worked-calc">X₁ = (5 × 1 + 1) mod 16 = 6
Y₁ = (3 × 1 + 2) mod 16 = 5
Z₁ = (X₁ + Y₁) mod 16 = (6 + 5) mod 16 = 11
R₁ = 11 / 16 = 0.6875</span><span class="worked-note">Advance both generators first, then combine.</span></li>
<li><span class="worked-calc">X₂ = (5 × 6 + 1) mod 16 = 31 mod 16 = 15
Y₂ = (3 × 5 + 2) mod 16 = 17 mod 16 = 1
Z₂ = (X₂ + Y₂) mod 16 = (15 + 1) mod 16 = 0
R₂ = 0 / 16 = 0.00</span><span class="worked-note">16 mod 16 = 0 — a legitimate output, not an error. Do not drop it.</span></li>
<li><span class="worked-calc">X₃ = (5 × 15 + 1) mod 16 = 76 mod 16 = 12
Y₃ = (3 × 1 + 2) mod 16 = 5
Z₃ = (12 + 5) mod 16 = 1
R₃ = 1 / 16 = 0.0625</span></li>
</ol>
<div class="worked-result"><span>Combined numbers</span><b>2, 11, 0, 1</b><span>normalized</span><b>0.125, 0.6875, 0.00, 0.0625</b></div>
</div>

<h2>6.5 Mid-Square Random Number Generator</h2>
<p>Proposed by <strong>Von Neumann</strong> in 1946. One of the earliest methods.</p>
<h3>Algorithm</h3>
<ol>
<li>Start with an n-digit seed</li>
<li>Square the seed</li>
<li>Extract the middle n digits → this is the next random number</li>
<li>Repeat</li>
</ol>
<div class="worked">
<div class="worked-head"><span>Mid-square — 4-digit seed X₀ = 1234</span><span class="meta">Lesson example</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p06">n2 p06</button></p>
<div class="worked-givens">
<div><span>Seed X₀</span><b>1234</b></div>
<div><span>Digits kept</span><b>4</b></div>
<div><span>Number of values</span><b>5</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">X₁ = (1234)² = 1 522 756
pad to 8 digits → 01522756
middle 4 digits → 5227</span><span class="worked-note">A 4-digit number squared gives at most 8 digits, so always write it as exactly 8 — pad with a leading zero when the square is short. The middle 4 of 01522756 are the digits in positions 3–6: 5 2 2 7.</span></li>
<li><span class="worked-calc">X₂ = (5227)² = 27 321 529
middle 4 digits → 3215</span></li>
<li><span class="worked-calc">X₃ = (3215)² = 10 336 225
middle 4 digits → 3362</span></li>
<li><span class="worked-calc">X₄ = (3362)² = 11 303 044
middle 4 digits → 3030</span></li>
<li><span class="worked-calc">X₅ = (3030)² = 9 180 900
pad to 8 digits → 09180900
middle 4 digits → 1809</span><span class="worked-note">3030² is only 7 digits, so the leading zero is what makes the middle-4 extraction correct. Without it you would take 1809 out of the wrong position.</span></li>
</ol>
<div class="worked-result"><span>Random numbers</span><b>5227, 3215, 3362, 3030, 1809</b></div>
</div>
<div class="concept-box warn">
<figure class="figure-wrap">

<svg class="figure wide" viewBox="0 0 660 320" role="img" aria-label="Mid-square extraction drawn as two digit strips. In the first strip the seed 1234 squared gives 1 522 756, padded to eight digits as 0 1 5 2 2 7 5 6, and the middle four digits 5 2 2 7 are highlighted to give the next value 5227. In the second strip 5227 squared gives 27 321 529 and the middle four digits 3 2 1 5 are highlighted to give 3215.">

<text class="fig-t sm start" x="20" y="26">Mid-square method — square the seed, pad to 2n digits, keep the middle n</text>

<text class="fig-t sm start" x="60" y="58">X₀ = 1234    →    1234² = 1 522 756    →    pad to 8 digits</text>

<rect class="fig-node" x="60" y="66" width="44" height="48" rx="6"/>
<text class="fig-t mono" x="82" y="97">0</text>
<rect class="fig-node" x="108" y="66" width="44" height="48" rx="6"/>
<text class="fig-t mono" x="130" y="97">1</text>
<rect class="fig-node solid" x="156" y="66" width="44" height="48" rx="6"/>
<text class="fig-t mono on-solid" x="178" y="97">5</text>
<rect class="fig-node solid" x="204" y="66" width="44" height="48" rx="6"/>
<text class="fig-t mono on-solid" x="226" y="97">2</text>
<rect class="fig-node solid" x="252" y="66" width="44" height="48" rx="6"/>
<text class="fig-t mono on-solid" x="274" y="97">2</text>
<rect class="fig-node solid" x="300" y="66" width="44" height="48" rx="6"/>
<text class="fig-t mono on-solid" x="322" y="97">7</text>
<rect class="fig-node" x="348" y="66" width="44" height="48" rx="6"/>
<text class="fig-t mono" x="370" y="97">5</text>
<rect class="fig-node" x="396" y="66" width="44" height="48" rx="6"/>
<text class="fig-t mono" x="418" y="97">6</text>

<path class="fig-edge pri" d="M156,122 V130 H344 V122"/>
<text class="fig-t sm pri" x="250" y="146">middle 4 of 8  →  X₁ = 5227</text>
<text class="fig-t sm end" x="52" y="97">pad</text>

<text class="fig-t sm start" x="60" y="190">X₁ = 5227    →    5227² = 27 321 529    →    already 8 digits</text>

<rect class="fig-node" x="60" y="198" width="44" height="48" rx="6"/>
<text class="fig-t mono" x="82" y="229">2</text>
<rect class="fig-node" x="108" y="198" width="44" height="48" rx="6"/>
<text class="fig-t mono" x="130" y="229">7</text>
<rect class="fig-node solid" x="156" y="198" width="44" height="48" rx="6"/>
<text class="fig-t mono on-solid" x="178" y="229">3</text>
<rect class="fig-node solid" x="204" y="198" width="44" height="48" rx="6"/>
<text class="fig-t mono on-solid" x="226" y="229">2</text>
<rect class="fig-node solid" x="252" y="198" width="44" height="48" rx="6"/>
<text class="fig-t mono on-solid" x="274" y="229">1</text>
<rect class="fig-node solid" x="300" y="198" width="44" height="48" rx="6"/>
<text class="fig-t mono on-solid" x="322" y="229">5</text>
<rect class="fig-node" x="348" y="198" width="44" height="48" rx="6"/>
<text class="fig-t mono" x="370" y="229">2</text>
<rect class="fig-node" x="396" y="198" width="44" height="48" rx="6"/>
<text class="fig-t mono" x="418" y="229">9</text>

<path class="fig-edge pri" d="M156,254 V262 H344 V254"/>
<text class="fig-t sm pri" x="250" y="278">middle 4 of 8  →  X₂ = 3215</text>

<text class="fig-t sm start" x="20" y="308">The pad is not decoration: 3030² is only 7 digits, and an unpadded square puts the window in the wrong place.</text>

</svg>

<figcaption>Fig 6.1 — Mid-square extraction, on the same seed as the worked example. The window is always the <em>middle</em> n digits of the 2n-digit square, so an n-digit seed that squares to fewer than 2n digits must be padded on the left first. Highlighted digits are the ones that survive into the next value.</figcaption>

</figure>

<h4>Problems with Mid-Square</h4>
<p>Can degenerate to 0 (once 0000 appears, all subsequent values are 0). Short period. Not recommended for serious simulation.</p>
</div>

<h2>6.6 Qualities of an Efficient Random Number Generator</h2>
<ol>
<li><strong>Uniformity:</strong> Numbers should be uniformly distributed</li>
<li><strong>Independence:</strong> No correlation between successive numbers</li>
<li><strong>Long period:</strong> Should not repeat for a long sequence</li>
<li><strong>Reproducibility:</strong> Same seed → same sequence (for debugging)</li>
<li><strong>Fast computation:</strong> Should be computationally efficient</li>
<li><strong>Non-repeating:</strong> For the length of use needed</li>
</ol>

<h2>6.7–6.8 Testing for Randomness</h2>
<p>Pseudo-random numbers are only useful if they survive statistical testing. Every test sets up a null hypothesis and either rejects it or fails to reject it:</p>
<div class="concept-box">
<h4>The Hypothesis Testing Framework</h4>
<p><strong>H₀:</strong> the numbers are uniformly distributed and independent (they <em>are</em> random).<br>
<strong>H₁:</strong> the numbers are not uniformly distributed, or not independent.</p>
<p><strong>Decision rule:</strong> compute the test statistic. If it is <strong>less than</strong> the critical value, <strong>fail to reject H₀</strong> — the generator passes. If it <strong>exceeds</strong> the critical value, <strong>reject H₀</strong> — the generator fails.</p>
<p>A stated confidence level of 95% means α = 0.05, so there is a 5% chance of rejecting a good generator (Type I error).</p>
</div>
<h3>Categories of Tests</h3>
<ul>
<li><strong>Uniformity tests</strong> — is the distribution flat over [0,1)? → Frequency test, Chi-Square, Kolmogorov–Smirnov</li>
<li><strong>Independence tests</strong> — is each number unrelated to the ones before it? → Auto-Correlation, Run Test, Gap Test</li>
<li><strong>Pattern tests</strong> — do the digit patterns match theory? → Poker Test</li>
</ul>
<p>No single test proves randomness. A generator is accepted only after it passes the whole battery of tests, and the tests are complementary: chi-square tells you about the distribution but says nothing about the order in which numbers appear.</p>
<h3>Frequency (Uniformity) Test</h3>
<p>The simplest uniformity check: divide [0,1] into k equal intervals, count how many numbers fall in each, and confirm every interval holds roughly N/k values. The chi-square test in section 6.9 is the formal version of this idea.</p>

<h2>6.9 Chi-Square Test</h2>
<div class="formula-box">χ² = Σ (Oᵢ - Eᵢ)² / Eᵢ</div>
<p>where Oᵢ = observed frequency, Eᵢ = expected frequency</p>
<h3>Steps</h3>
<ol>
<li>Divide the range [0, 99] into n equal intervals</li>
<li>Count observed frequency (Oᵢ) in each interval</li>
<li>Calculate expected frequency: Eᵢ = N/n (total numbers / intervals)</li>
<li>Calculate χ² statistic</li>
<li>Compare with χ²(α, n-1) from table</li>
<li>If calculated χ² < table value → numbers are random (fail to reject H₀)</li>
</ol>

<div class="worked">
<div class="worked-head"><span>Chi-square test on 50 two-digit random numbers</span><span class="meta">10 intervals · α = 0.05</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p20">n2 p20</button></p>
<div class="worked-givens">
<div><span>N</span><b>50</b></div>
<div><span>Intervals n</span><b>10 (width 10)</b></div>
<div><span>Eᵢ = N/n</span><b>50/10 = 5</b></div>
<div><span>df = n − 1</span><b>9</b></div>
</div>
<p>The 50 numbers, in the order given:</p>
<div class="formula-box">36, 91, 51, 02, 54, 06, 58, 06, 58, 02, 54, 01, 48, 97, 43, 22, 83, 25, 79, 95, 42, 87, 73, 17, 02, 42, 95, 38, 79, 29, 65, 09, 55, 97, 39, 83, 31, 77, 17, 62, 03, 49, 90, 37, 13, 17, 58, 11, 51, 92</div>
<ol class="worked-steps">
<li><span class="worked-calc">H₀: the numbers are uniformly distributed on [0, 1)
H₁: they are not uniformly distributed</span><span class="worked-note">α = 0.05 for a 95% confidence level (level of significance = 1 − level of confidence).</span></li>
<li><span class="worked-calc">Count how many numbers fall in each interval — tally the list, do not estimate.</span>
<table><tr><th>Interval</th><th>Oᵢ</th><th>Eᵢ</th><th>Oᵢ − Eᵢ</th><th>(Oᵢ − Eᵢ)²</th><th>(Oᵢ − Eᵢ)²/Eᵢ</th></tr>
<tr><td>00 – 09</td><td>8</td><td>5</td><td>+3</td><td>9</td><td>1.80</td></tr>
<tr><td>10 – 19</td><td>5</td><td>5</td><td>0</td><td>0</td><td>0.00</td></tr>
<tr><td>20 – 29</td><td>3</td><td>5</td><td>−2</td><td>4</td><td>0.80</td></tr>
<tr><td>30 – 39</td><td>5</td><td>5</td><td>0</td><td>0</td><td>0.00</td></tr>
<tr><td>40 – 49</td><td>5</td><td>5</td><td>0</td><td>0</td><td>0.00</td></tr>
<tr><td>50 – 59</td><td>8</td><td>5</td><td>+3</td><td>9</td><td>1.80</td></tr>
<tr><td>60 – 69</td><td>2</td><td>5</td><td>−3</td><td>9</td><td>1.80</td></tr>
<tr><td>70 – 79</td><td>4</td><td>5</td><td>−1</td><td>1</td><td>0.20</td></tr>
<tr><td>80 – 89</td><td>3</td><td>5</td><td>−2</td><td>4</td><td>0.80</td></tr>
<tr><td>90 – 99</td><td>7</td><td>5</td><td>+2</td><td>4</td><td>0.80</td></tr>
<tr><td><strong>Total</strong></td><td><strong>50</strong></td><td><strong>50</strong></td><td>—</td><td>—</td><td><strong>8.00</strong></td></tr>
</table><span class="worked-note">ΣOᵢ must equal N. The ledger above has 8 + 5 + 3 + 5 + 5 + 8 + 2 + 4 + 3 + 7 = 50 — always check this before trusting the statistic, because one mis-tallied number changes the answer.</span></li>
<li><span class="worked-calc">χ² = Σ (Oᵢ − Eᵢ)² / Eᵢ = 1.80 + 0.00 + 0.80 + 0.00 + 0.00 + 1.80 + 1.80 + 0.20 + 0.80 + 0.80
χ² = 8.00</span></li>
<li><span class="worked-calc">Rejection region: χ²(α, n − 1) = χ²(0.05, 9) = 16.919</span><span class="worked-note">Critical values are always read with df = n − 1 = 10 − 1 = 9, not 10.</span></li>
</ol>
<div class="worked-result"><span>χ² = 8.00 &lt; 16.919</span><b>Fail to reject H₀ — the numbers are uniform</b></div>
</div>
<div class="concept-box warn">
<h4>Why the number of intervals matters</h4>
<p>The same 50 values grouped into <strong>5</strong> intervals give Oᵢ = 13, 8, 13, 6, 10 against Eᵢ = 10, so χ² = 3.80 with df = 4 and a critical value of 9.488 — the same conclusion by a different route. <strong>State the grouping you used</strong>, because χ² and its degrees of freedom are not comparable between two different groupings.</p>
</div>

<h2>6.10 Testing for Auto-Correlation</h2>
<p>The <strong>auto-correlation test</strong> asks whether a number is correlated with the number <em>l</em> places after it. The uniformity tests look at the values; this one looks at the <strong>order</strong>, so it catches a generator that produces a beautifully flat but predictable sequence.</p>
<h3>Procedure</h3>
<ol>
<li>Choose the position i and the lag m (the question usually supplies them, e.g. "the 3rd, 8th, 13th … numbers", which means i = 3 and m = 5)</li>
<li>Find the largest M with <strong>i + (M + 1)m ≤ N</strong></li>
<li>Form the products RᵢRᵢ₊ₘ, Rᵢ₊ₘRᵢ₊₂ₘ, … up to Rᵢ₊ₘₘRᵢ₊₍ₘ₊₁₎ₘ — there are <strong>M + 1</strong> of them</li>
<li>Compute ρ̂, then σ<sub>ρ̂</sub>, then Z₀</li>
<li>Compare |Z₀| with Z<sub>α/2</sub></li>
</ol>
<div class="formula-box">ρ̂ = [ 1/(M+1) · Σₖ₌₀ᴹ (Rᵢ₊ₖₘ × Rᵢ₊₍ₖ₊₁₎ₘ) ] − 0.25
σ<sub>ρ̂</sub> = √[ (13M + 7) / (12(M + 1)) ]
Z₀ = ρ̂ / σ<sub>ρ̂</sub>        reject H₀ if |Z₀| &gt; Z<sub>α/2</sub></div>
<p>The constant <strong>0.25</strong> is the value the sum would have for perfectly independent numbers (the mean of RᵢRᵢ₊ₘ is ¼), so ρ̂ measures the deviation from independence. At α = 0.05, Z<sub>0.025</sub> = 1.96.</p>
<div class="worked">
<div class="worked-head"><span>Auto-correlation at lag 5, starting at the 3rd number</span><span class="meta">2014 F · 2012 C · 2010 C</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p23">n2 p23</button></p>
<div class="worked-givens">
<div><span>N</span><b>30</b></div>
<div><span>Start position i</span><b>3</b></div>
<div><span>Lag m</span><b>5</b></div>
<div><span>Z<sub>α/2</sub></span><b>1.96</b></div>
</div>
<p>The 30 numbers, read left to right as R₁ … R₃₀:</p>
<div class="formula-box">R₁–R₅    0.12  0.01  0.23  0.28  0.89
R₆–R₁₀   0.31  0.64  0.28  0.83  0.93
R₁₁–R₁₅  0.99  0.15  0.33  0.35  0.91
R₁₆–R₂₀  0.41  0.60  0.27  0.75  0.38
R₂₁–R₂₅  0.68  0.49  0.05  0.43  0.95
R₂₆–R₃₀  0.50  0.19  0.36  0.69  0.87</div>
<ol class="worked-steps">
<li><span class="worked-calc">H₀: the 3rd, 8th, 13th … numbers are not correlated
H₁: they are correlated</span></li>
<li><span class="worked-calc">i + (M + 1)m ≤ N
3 + (M + 1) × 5 ≤ 30
(M + 1) × 5 ≤ 27
M + 1 = 5,  so M = 4</span><span class="worked-note">27/5 = 5.4, and M + 1 must be a whole number, so take 5 — that is the number of products to compute.</span></li>
<li><span class="worked-calc">The indices are i + km for k = 0 … M + 1:   3, 8, 13, 18, 23, 28
(28 ≤ 30, so the choice of M is sound)

R₃  = 0.23    R₈  = 0.28
R₁₃ = 0.33    R₁₈ = 0.27
R₂₃ = 0.05    R₂₈ = 0.36</span></li>
<li><span class="worked-calc">R₃ R₈   = 0.23 × 0.28 = 0.0644
R₈ R₁₃  = 0.28 × 0.33 = 0.0924
R₁₃ R₁₈ = 0.33 × 0.27 = 0.0891
R₁₈ R₂₃ = 0.27 × 0.05 = 0.0135
R₂₃ R₂₈ = 0.05 × 0.36 = 0.0180
                        ──────
                 Σ = 0.2774</span><span class="worked-note">Five products, because M + 1 = 5.</span></li>
<li><span class="worked-calc">ρ̂ = 0.2774 / 5 − 0.25 = 0.05548 − 0.25 = −0.1945</span></li>
<li><span class="worked-calc">σ<sub>ρ̂</sub> = √[ (13 × 4 + 7) / (12 × 5) ] = √(59/60) = √0.9833 = 0.9916</span></li>
<li><span class="worked-calc">Z₀ = ρ̂ / σ<sub>ρ̂</sub> = −0.1945 / 0.9916 = −0.196</span></li>
<li><span class="worked-calc">|Z₀| = 0.196 ≤ 1.96  →  fail to reject H₀</span></li>
</ol>
<div class="worked-result"><span>Z₀ = −0.196</span><b>the numbers are independent — no auto-correlation at lag 5</b></div>
</div>
<div class="concept-box important">
<h4>Do not use m where M belongs</h4>
<p>Two different symbols are in play and swapping them is the usual mistake: <strong>m is the lag</strong> (5 here) and <strong>M is the number of steps along the lag minus one</strong> (4 here). σ<sub>ρ̂</sub> uses M, and the divisor of ρ̂ is <strong>M + 1</strong>, which is also the count of products. If your divisor and your product count disagree, one of them is wrong.</p>
</div>

<h2>6.11 Poker Test</h2>
<p>Classifies n-digit numbers by their digit patterns and tests using chi-square.</p>
<h3>For 3-digit numbers, classifications:</h3>
<ul>
<li><strong>All different</strong> (e.g., 123): P = 10×9×8/10³ = 0.720</li>
<li><strong>One pair</strong> (e.g., 112): P = 0.270</li>
<li><strong>Three of a kind</strong> (e.g., 111): P = 0.010</li>
</ul>
<p>Compare observed vs expected using χ² test.</p>

<div class="worked">
<div class="worked-head"><span>Poker test on 1000 three-digit numbers</span><span class="meta">2011 F · 3 categories</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p28">n2 p28</button></p>
<div class="worked-givens">
<div><span>N</span><b>1000</b></div>
<div><span>Digits per number</span><b>3</b></div>
<div><span>Categories k</span><b>3</b></div>
<div><span>df = k − 1</span><b>2</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">H₀: the digit patterns follow the theoretical probabilities (the numbers are random)
H₁: the digit patterns do not</span></li>
<li><span class="worked-calc">Expected probability of each category, out of 10³ = 1000 possible numbers:

All different  →  10 × 9 × 8 = 720  →  P = 720/1000 = 0.720
One pair       →  10 × 3 × 9 = 270  →  P = 270/1000 = 0.270
Three of a kind→  10         = 10   →  P = 10/1000  = 0.010
                 ─────────────────────────────────────────
                 total = 1000/1000 = 1.000</span><span class="worked-note">Read "one pair" as: choose the repeated digit (10), choose which of the 3 positions holds the odd digit (3), choose that odd digit (9) — which is why 000 and 111 fall under "three of a kind", not here.</span></li>
<li><span class="worked-calc">Observed counts, converted to the expected frequencies Eᵢ = P × N:</span>
<table>
<tr><th>Category</th><th>Oᵢ</th><th>Eᵢ = P × 1000</th><th>Oᵢ − Eᵢ</th><th>(Oᵢ − Eᵢ)²</th><th>(Oᵢ − Eᵢ)²/Eᵢ</th></tr>
<tr><td class="row-head">All different</td><td>680</td><td>720</td><td>−40</td><td>1600</td><td>2.222</td></tr>
<tr><td class="row-head">One pair</td><td>289</td><td>270</td><td>+19</td><td>361</td><td>1.337</td></tr>
<tr><td class="row-head">Three of a kind</td><td>31</td><td>10</td><td>+21</td><td>441</td><td>44.100</td></tr>
<tr><td><strong>Total</strong></td><td><strong>1000</strong></td><td><strong>1000</strong></td><td>—</td><td>—</td><td><strong>47.659</strong></td></tr>
</table>
<span class="worked-note">ΣOᵢ = 1000 = N ✓ and ΣEᵢ = 1000 ✓, so the table is complete. The last column adds down to χ² = 47.659.</span></li>
<li><span class="worked-calc">Rejection region: χ²(α, k − 1) = χ²(0.05, 2) = 5.991</span><span class="worked-note">df is the number of categories minus one = 3 − 1 = 2. It is not the number of digits.</span></li>
</ol>
<div class="worked-result"><span>χ² = 47.659 &gt; 5.991</span><b>Reject H₀ — the digit patterns are not random</b></div>
</div>
<p>Look at which category caused it: the "three of a kind" count of 31 is more than three times the expected 10. One badly-weighted category is enough to fail the test even though the other two are close to expectation.</p>

<h2>6.12 Run Test (Runs Up and Down Test)</h2>
<p>The <strong>run test</strong> checks independence using only the <em>order</em> of the numbers, never their values. A <strong>run</strong> is a maximal succession of numbers moving in the same direction.</p>
<h3>Procedure</h3>
<ol>
<li>Write the sequence R₁, R₂, …, R<sub>N</sub></li>
<li>Mark each adjacent difference as <strong>+</strong> (the number rose) or <strong>−</strong> (it fell)</li>
<li>Count the total number of runs <strong>a</strong> — each maximal block of identical signs is one run</li>
<li>Compute the expected number of runs and its standard deviation</li>
<li>Compute Z₀ and compare it with Z<sub>α/2</sub></li>
</ol>
<div class="formula-box">μ<sub>a</sub> = (2N − 1)/3 &nbsp;&nbsp;&nbsp; σ²_a = (16N − 29)/90 &nbsp;&nbsp;&nbsp; Z₀ = (a − μ<sub>a</sub>)/σ<sub>a</sub></div>
<p><strong>Decision:</strong> if −Z<sub>α/2</sub> ≤ Z₀ ≤ Z<sub>α/2</sub> the numbers are independent. At α = 0.05, Z<sub>α/2</sub> = 1.96; at α = 0.02, Z<sub>α/2</sub> = 2.33.</p>
<div class="worked">
<div class="worked-head"><span>Run test — a 10-number sequence</span><span class="meta">α = 0.05, Z<sub>α/2</sub> = 1.96</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p21">n2 p21</button></p>
<div class="worked-givens">
<div><span>N</span><b>10</b></div>
<div><span>Signs counted</span><b>N − 1 = 9</b></div>
<div><span>α</span><b>0.05</b></div>
<div><span>Z<sub>α/2</sub></span><b>1.96</b></div>
</div>
<div class="formula-box">0.42, 0.18, 0.65, 0.03, 0.79, 0.55, 0.32, 0.11, 0.88, 0.61</div>
<ol class="worked-steps">
<li><span class="worked-calc">H₀: the random numbers are independent
H₁: they are not independent</span></li>
<li><span class="worked-calc">Write + where the number rose and − where it fell:

0.42→0.18  −      0.18→0.65  +      0.65→0.03  −
0.03→0.79  +      0.79→0.55  −      0.55→0.32  −
0.32→0.11  −      0.11→0.88  +      0.88→0.61  −

sign string:  − + − + − − − + −</span><span class="worked-note">Nine comparisons for ten numbers. Watch the two equal-and-adjacent case here: 0.18 → 0.65 rises, and 0.55 → 0.32 falls.</span></li>
<li><span class="worked-calc">Group the signs into maximal blocks of the same sign:
[−] [+ ] [−] [+ ] [− − −] [+ ] [−]

number of runs  a = 7</span></li>
<li><span class="worked-calc">μ<sub>a</sub> = (2N − 1)/3 = (2 × 10 − 1)/3 = 19/3 = 6.333
σ²_a = (16N − 29)/90 = (160 − 29)/90 = 131/90 = 1.456
σ<sub>a</sub> = √1.456 = 1.207</span></li>
<li><span class="worked-calc">Z₀ = (a − μ<sub>a</sub>)/σ<sub>a</sub> = (7 − 6.333)/1.207 = 0.667/1.207 = 0.55</span></li>
<li><span class="worked-calc">−1.96 ≤ 0.55 ≤ 1.96  →  fail to reject H₀</span></li>
</ol>
<div class="worked-result"><span>Z₀ = 0.55</span><b>the sequence shows no evidence of dependence</b></div>
</div>

<div class="worked">
<div class="worked-head"><span>Run test — the 40-number sequence from class</span><span class="meta">N = 40 · α = 0.05</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p21">n2 p21</button></p>
<div class="worked-givens">
<div><span>N</span><b>40</b></div>
<div><span>Signs counted</span><b>N − 1 = 39</b></div>
<div><span>Z<sub>α/2</sub></span><b>1.96</b></div>
</div>
<div class="formula-box">0.41 0.68 0.89 0.94 0.74 0.41 0.55 0.62 0.36 0.27
0.19 0.72 0.75 0.08 0.54 0.02 0.01 0.36 0.16 0.28
0.18 0.01 0.95 0.61 0.18 0.47 0.23 0.32 0.82 0.53
0.31 0.12 0.73 0.04 0.83 0.45 0.13 0.57 0.63 0.29</div>
<ol class="worked-steps">
<li><span class="worked-calc">H₀: the random numbers are independent
H₁: they are not independent</span></li>
<li><span class="worked-calc">Mark every move, then group the signs:

+ + + − − + + − − − + + − + − − + − + − −
+ − − + − + + − − − + − + − − + + −

runs:  +++ | −−++ | −−−++ | −+ | −−+ | −+ | −−+ | −−+ | −+ | −−+ | +−
number of runs  a = 24</span><span class="worked-note">With N = 40 there are 39 signs. Count in blocks of similar signs rather than one by one — a single missed sign changes a.</span></li>
<li><span class="worked-calc">μ<sub>a</sub> = (2 × 40 − 1)/3 = 79/3 = 26.33
σ²_a = (16 × 40 − 29)/90 = 611/90 = 6.789
σ<sub>a</sub> = √6.789 = 2.61</span></li>
<li><span class="worked-calc">Z₀ = (a − μ<sub>a</sub>)/σ<sub>a</sub> = (24 − 26.33)/2.61 = −2.33/2.61 = −0.89</span></li>
<li><span class="worked-calc">−1.96 ≤ −0.89 ≤ 1.96  →  fail to reject H₀</span></li>
</ol>
<div class="worked-result"><span>Z₀ = −0.89</span><b>the numbers are independent</b></div>
</div>
<div class="concept-box warn">
<h4>Watch the Counting Convention</h4>
<p>Decide up front whether the first or last observation starts a run, then apply the convention consistently. Different textbooks count one run more or fewer; the worked answers here count every maximal block of like signs, including single-element blocks.</p>
</div>

<h2>6.13 Kolmogorov–Smirnov (K–S) Test</h2>
<p>The K–S test compares the <strong>empirical cumulative distribution</strong> F<sub>n</sub>(x) with the <strong>theoretical cumulative distribution</strong> F(x). For numbers on [0,1), F(x) = x. Unlike chi-square it needs <strong>no grouping into intervals</strong>, which makes it the stronger test — and it can be applied to any hypothesised distribution, not just the uniform.</p>
<h3>Procedure</h3>
<ol>
<li>Sort the N numbers in ascending order: R₁ ≤ R₂ ≤ … ≤ R<sub>N</sub></li>
<li>For each i, the empirical CDF <em>after</em> R<sub>i</sub> is i/N and <em>before</em> R<sub>i</sub> is (i − 1)/N; the theoretical value is F(R<sub>i</sub>) = R<sub>i</sub></li>
<li>Compute both deviations for every i and keep the largest absolute one</li>
<li>Compare D with the critical value</li>
<li>If D ≤ the critical value, fail to reject H₀ — the numbers are uniformly distributed</li>
</ol>
<div class="formula-box">D = max<sub>i</sub> { |i/N − R<sub>i</sub>| , |R<sub>i</sub> − (i − 1)/N| } &nbsp;&nbsp;&nbsp; D<sub>critical</sub> = D<sub>α</sub> / √N</div>
<p>For large samples D<sub>0.05</sub> = 1.36 and D<sub>0.01</sub> = 1.63; small samples (N &lt; 35) use the exact table, which gives about 0.41 for N = 10 at α = 0.05.</p>
<div class="worked">
<div class="worked-head"><span>K–S test — one-sample, N = 10</span><span class="meta">2011 C · 2010 C</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p30">n2 p30</button></p>
<div class="worked-givens">
<div><span>N</span><b>10</b></div>
<div><span>α</span><b>0.05</b></div>
<div><span>D<sub>α</sub> = 1.36</span><b>for large N</b></div>
</div>
<div class="formula-box">0.24, 0.89, 0.11, 0.61, 0.23, 0.86, 0.41, 0.64, 0.50, 0.65</div>
<ol class="worked-steps">
<li><span class="worked-calc">H₀: the numbers are uniformly distributed on [0, 1)
H₁: they are not uniformly distributed</span></li>
<li><span class="worked-calc">Sort the numbers — they must be ascending before anything is tabulated:
0.11, 0.23, 0.24, 0.41, 0.50, 0.61, 0.64, 0.65, 0.86, 0.89</span></li>
<li><table>
<tr><th>i</th><th>R<sub>i</sub></th><th>i/N</th><th>F(R<sub>i</sub>) = R<sub>i</sub></th><th>|i/N − R<sub>i</sub>|</th><th>(i−1)/N</th><th>|R<sub>i</sub> − (i−1)/N|</th></tr>
<tr><td>1</td><td>0.11</td><td>0.1</td><td>0.11</td><td>0.01</td><td>0.0</td><td><strong>0.11</strong></td></tr>
<tr><td>2</td><td>0.23</td><td>0.2</td><td>0.23</td><td>0.03</td><td>0.1</td><td><strong>0.13</strong></td></tr>
<tr><td>3</td><td>0.24</td><td>0.3</td><td>0.24</td><td>0.06</td><td>0.2</td><td>0.04</td></tr>
<tr><td>4</td><td>0.41</td><td>0.4</td><td>0.41</td><td>0.01</td><td>0.3</td><td>0.11</td></tr>
<tr><td>5</td><td>0.50</td><td>0.5</td><td>0.50</td><td>0.00</td><td>0.4</td><td>0.10</td></tr>
<tr><td>6</td><td>0.61</td><td>0.6</td><td>0.61</td><td>0.01</td><td>0.5</td><td>0.11</td></tr>
<tr><td>7</td><td>0.64</td><td>0.7</td><td>0.64</td><td>0.06</td><td>0.6</td><td>0.04</td></tr>
<tr><td>8</td><td>0.65</td><td>0.8</td><td>0.65</td><td><strong>0.15</strong></td><td>0.7</td><td>0.05</td></tr>
<tr><td>9</td><td>0.86</td><td>0.9</td><td>0.86</td><td>0.04</td><td>0.8</td><td>0.06</td></tr>
<tr><td>10</td><td>0.89</td><td>1.0</td><td>0.89</td><td>0.11</td><td>0.9</td><td>0.01</td></tr>
</table><span class="worked-note">F(Rᵢ) = Rᵢ because the theoretical distribution is uniform on [0, 1). Both deviations are taken at every i: the empirical CDF can sit above or below the theoretical line, and D is the worse of the two.</span></li>
<li><span class="worked-calc">D⁺ = max(i/N − Rᵢ)  = 0.15   (at i = 8)
D⁻ = max(Rᵢ − (i−1)/N) = 0.13   (at i = 2)
D  = max(D⁺, D⁻) = 0.15</span></li>
<li><span class="worked-calc">Critical value for large samples: D<sub>critical</sub> = D<sub>α</sub> / √N = 1.36 / √10 = 1.36 / 3.162 = 0.430
(small-sample exact table for N = 10 ≈ 0.41)</span></li>
</ol>
<div class="worked-result"><span>D = 0.15 &lt; 0.430</span><b>fail to reject H₀ — consistent with a uniform [0,1) generator</b></div>
</div>

<div class="worked">
<div class="worked-head"><span>K–S test — the short sequence worked in class</span><span class="meta">D<sub>α</sub> = 0.565 given</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p30">n2 p30</button></p>
<div class="worked-givens">
<div><span>N</span><b>6</b></div>
<div><span>α</span><b>0.05</b></div>
<div><span>D<sub>α</sub></span><b>0.565 (given)</b></div>
</div>
<div class="formula-box">0.63, 0.49, 0.24, 0.57, 0.71, 0.89</div>
<ol class="worked-steps">
<li><span class="worked-calc">H₀: the numbers are uniformly distributed on [0, 1)
H₁: they are not uniformly distributed</span></li>
<li><span class="worked-calc">Sorted:  0.24, 0.49, 0.57, 0.63, 0.71, 0.89</span></li>
<li><span class="worked-calc">Tabulate the two deviations at every i — keep the sign, because D⁺ and D⁻ are the largest value <em>within</em> each column:</span>
<table>
<tr><th>i</th><th>Rᵢ</th><th>i/N</th><th>i/N − Rᵢ</th><th>Rᵢ − (i−1)/N</th></tr>
<tr><td>1</td><td>0.24</td><td>0.167</td><td>−0.073</td><td>0.240</td></tr>
<tr><td>2</td><td>0.49</td><td>0.333</td><td>−0.157</td><td>0.320</td></tr>
<tr><td>3</td><td>0.57</td><td>0.500</td><td>−0.070</td><td>0.240</td></tr>
<tr><td>4</td><td>0.63</td><td>0.667</td><td>0.037</td><td>0.130</td></tr>
<tr><td>5</td><td>0.71</td><td>0.833</td><td>0.123</td><td>0.043</td></tr>
<tr><td>6</td><td>0.89</td><td>1.000</td><td>0.110</td><td>0.057</td></tr>
<tr><td><strong>Max</strong></td><td colspan="2">largest value in each column</td><td><strong>0.123</strong></td><td><strong>0.320</strong></td></tr>
</table>
<span class="worked-note">i/N is 1/6, 2/6, 3/6 … not 0.2, 0.4 — with N = 6 the thirds have to be exact enough to compare with Rᵢ. Row 2 is the largest <em>negative</em> gap (0.333 − 0.49 = −0.157); D⁺ takes the largest positive gap, which is row 5.</span></li>
<li><span class="worked-calc">D⁺ = max(i/N − Rᵢ)   = 0.123
D⁻ = max(Rᵢ − (i−1)/N) = 0.32
D  = max(0.123, 0.32) = 0.32</span></li>
<li><span class="worked-calc">Test:  D &lt; D<sub>α</sub>  →  0.32 &lt; 0.565  →  do not reject H₀</span></li>
</ol>
<div class="worked-result"><span>D = 0.32 &lt; 0.565</span><b>the random numbers are uniform</b></div>
</div>
<div class="concept-box tip">
<h4>Two K–S forms, one idea</h4>
<p>The <strong>one-sample</strong> test above compares the numbers with a claimed distribution; the <strong>two-sample</strong> test compares two data sets against each other, using D<sub>α</sub> = C(α) × √[(n₁ + n₂)/(n₁n₂)] with C(0.05) = 1.36 — for n₁ = n₂ = 124 that gives D<sub>α</sub> = 0.172. Both use the same statistic and the same decision rule.</p>
</div>

<h3>Choosing the Right Test</h3>
<table>
<tr><th>Test</th><th>What it verifies</th><th>Statistic</th><th>Critical value</th></tr>
<tr><td>Frequency / Chi-Square</td><td>Uniformity across grouped intervals</td><td>χ² = Σ(Oᵢ − Eᵢ)²/Eᵢ</td><td>χ²(α, k − 1)</td></tr>
<tr><td>Kolmogorov–Smirnov</td><td>Uniformity of the whole CDF, no grouping</td><td>D = max |F<sub>n</sub> − F|</td><td>D<sub>α</sub>/√N (1.36 at α = 0.05)</td></tr>
<tr><td>Auto-Correlation</td><td>Independence of numbers separated by lag l</td><td>Z₀ = ρ̂/σ<sub>ρ̂</sub></td><td>Z<sub>α/2</sub> (1.96)</td></tr>
<tr><td>Run Test</td><td>Independence — order of up and down moves</td><td>Z₀ = (a − μ<sub>a</sub>)/σ<sub>a</sub></td><td>Z<sub>α/2</sub> (1.96)</td></tr>
<tr><td>Poker Test</td><td>Independence of digit patterns inside each number</td><td>χ² = Σ(Oᵢ − Eᵢ)²/Eᵢ</td><td>χ²(α, k − 1)</td></tr>
<tr><td>Gap Test</td><td>Length of gaps between numbers in a chosen range</td><td>χ² = Σ(Oᵢ − Eᵢ)²/Eᵢ</td><td>χ²(α, k − 1)</td></tr>
</table>
<div class="concept-box warn">
<h4>Exam Tip</h4>
<p>LCM generation, the chi-square test and the auto-correlation test are the most frequently asked numericals from this chapter. The <strong>run test</strong> and the <strong>Kolmogorov–Smirnov test</strong> are the two items students most often skip, and they have both already appeared (2015 F and 2011 C / 2010 C) — do not leave them out.</p>
</div>
`,

quiz: [
  {q:"What makes a number 'pseudo-random'?", options:["It's truly random","It's generated by a deterministic algorithm but appears random","It's from a table","It's negative"], answer:1, explanation:"Pseudo-random numbers are generated by a deterministic algorithm but appear random. 'Pseudo' means false/fake."},
  {q:"In LCM, Xₙ₊₁ = (a×Xₙ + c) mod m, what is 'c'?", options:["Modulus","Multiplier","Increment","Seed"], answer:2, explanation:"c is the increment. a is multiplier, m is modulus, X₀ is seed."},
  {q:"Using LCM with X₀=27, a=17, c=43, m=100, what is X₁?", options:["2","77","52","27"], answer:0, explanation:"X₁ = (17×27+43) mod 100 = 502 mod 100 = 2."},
  {q:"The mid-square method was proposed by:", options:["Kendall","Naylor","Von Neumann","Gordon"], answer:2, explanation:"John Von Neumann proposed the mid-square method in 1946 — one of the earliest RNG methods."},
  {q:"A problem with the mid-square method is:", options:["Too slow","Can degenerate to 0","Cannot generate even numbers","Requires special hardware"], answer:1, explanation:"Once the mid-square method produces 0000, all subsequent values will be 0 — the sequence degenerates."},
  {q:"In the Chi-Square test, if calculated χ² < table value:", options:["Numbers are not random","Numbers are random","Test is inconclusive","Need more data"], answer:1, explanation:"If χ² calculated < χ² critical, we fail to reject H₀ — the numbers pass the randomness test."},
  {q:"The Chi-Square formula is:", options:["Σ(Oᵢ+Eᵢ)²/Eᵢ","Σ(Oᵢ-Eᵢ)²/Eᵢ","Σ(Oᵢ×Eᵢ)/N","Σ(Oᵢ/Eᵢ)²"], answer:1, explanation:"χ² = Σ(Oᵢ - Eᵢ)²/Eᵢ where Oᵢ = observed frequency, Eᵢ = expected frequency."},
  {q:"In multiplicative congruential method, c equals:", options:["1","The seed","0","Infinity"], answer:2, explanation:"In multiplicative congruential method, c=0 (no increment). Formula: Xₙ₊₁ = (a×Xₙ) mod m."},
  {q:"In the Poker test for 3-digit numbers, P(all different) =", options:["0.720","0.270","0.010","0.500"], answer:0, explanation:"P(all different) = 10×9×8/10³ = 720/1000 = 0.720."},
  {q:"Which is NOT a quality of a good RNG?", options:["Uniformity","Independence","Short period","Reproducibility"], answer:2, explanation:"A good RNG should have a LONG period, not a short one. Short period means the sequence repeats quickly."},
  {q:"In the run test, the expected number of runs for N = 10 numbers is:", options:["6.33","5.00","7.50","9.00"], answer:0, explanation:"μ<sub>a</sub> = (2N − 1)/3 = (2×10 − 1)/3 = 19/3 = 6.333, with σ²_a = (16N − 29)/90 = 131/90 = 1.456."},
  {q:"The Kolmogorov–Smirnov statistic D is:", options:["The sum of squared differences between observed and expected frequencies","The maximum absolute deviation between the empirical and theoretical cumulative distributions","The correlation between numbers separated by a lag","The total number of runs up and down"], answer:1, explanation:"D = max |F<sub>n</sub>(x) − F(x)|, the largest gap between the observed and theoretical CDFs. It needs no grouping into intervals, which makes it stronger than chi-square."},
  {q:"For the K–S test with N = 10 at α = 0.05, the critical value is approximately:", options:["1.96","0.430 (1.36/√10)","9.488","0.15"], answer:1, explanation:"D<sub>critical</sub> = D<sub>α</sub>/√N = 1.36/√10 = 0.430; the exact small-sample table gives about 0.41 for N = 10."},
  {q:"Chi-square and Kolmogorov–Smirnov both test uniformity. What does the run test check that they cannot?", options:["The mean of the numbers","The order/independence of the sequence","The variance of the numbers","The period of the generator"], answer:1, explanation:"Chi-square and K–S only look at how the values are distributed; they ignore the order in which they appear. The run test analyses the sequence of up and down moves, so it detects dependence."}
],

past: [
  {year:"2014 F", marks:"5", repeats:3, q:"What are the qualities of good random number generators? What are the methods used for testing?", occ:[{year:"2014 F", marks:"5", q:"What are the methods used for testing of random numbers?"}],
   variants:[{year:"2014 F", marks:"5", q:"What are the methods used for testing of random numbers?", answer:`<h4>Answer</h4>
<p>Random numbers are tested for the two required properties — uniformity and independence — by the following methods.</p>
<table>
<tr><th>Test</th><th>Property tested</th><th>Statistic and decision rule</th></tr>
<tr><td><strong>Frequency test</strong></td><td>Uniformity</td><td>Counts of values in k equal intervals; expected N/k. A gross check, usually replaced by chi-square.</td></tr>
<tr><td><strong>Chi-square test</strong></td><td>Uniformity</td><td>χ² = Σ(Oᵢ − Eᵢ)²/Eᵢ compared with χ²(α, k−1). If χ² &lt; table value, accept the numbers as random.</td></tr>
<tr><td><strong>Kolmogorov–Smirnov test</strong></td><td>Uniformity (whole distribution)</td><td>D = max |F<sub>n</sub>(x) − F(x)| compared with D<sub>α</sub>/√N. Needs no grouping, so it is stronger than chi-square.</td></tr>
<tr><td><strong>Auto-correlation test</strong></td><td>Independence between values a lag l apart</td><td>ρ̂ = (1/M) Σ Rᵢ Rᵢ₊ₗ − 0.25, then Z₀ = ρ̂ / σ<sub>ρ̂</sub> compared with Z<sub>α/2</sub> = 1.96.</td></tr>
<tr><td><strong>Run test (runs up and down)</strong></td><td>Independence from the order of the values</td><td>Count the runs a, then Z₀ = (a − μ<sub>a</sub>)/σ<sub>a</sub> with μ<sub>a</sub> = (2N−1)/3, σ²_a = (16N−29)/90, compared with 1.96.</td></tr>
<tr><td><strong>Gap test</strong></td><td>Independence, from the lengths of gaps</td><td>Chi-square on the observed gap lengths against the theoretical geometric distribution.</td></tr>
<tr><td><strong>Poker test</strong></td><td>Independence of digit patterns</td><td>Classify numbers by their digit patterns (all different, one pair, three of a kind) and apply chi-square.</td></tr>
</table>
<p>The tests are complementary: chi-square and K–S examine the distribution of values and ignore their order, while the auto-correlation, run and gap tests examine the order and ignore the distribution. A generator must pass both groups.</p>`}],
   answer:`<h4>Answer</h4>
<h4>Part 1 — Qualities of a good random number generator</h4>
<ol>
<li><strong>Uniformity:</strong> the values are uniformly distributed over (0, 1).</li>
<li><strong>Independence:</strong> no correlation between successive values.</li>
<li><strong>Long period:</strong> the sequence must not repeat within the length of any run.</li>
<li><strong>Reproducibility:</strong> the same seed regenerates the same sequence — essential for debugging and for controlled comparisons.</li>
<li><strong>Fast and cheap generation:</strong> millions of values may be required in one simulation.</li>
<li><strong>Small memory requirement</strong> and <strong>portability</strong> between machines.</li>
<li><strong>Several independent streams</strong>, one for each random component of the model.</li>
</ol>
<h4>Part 2 — Methods used for testing</h4>
<table class="comparison-table">
<tr><th>Test</th><th>Property tested</th><th>Statistic and decision rule</th></tr>
<tr><td><strong>Frequency test</strong></td><td>Uniformity</td><td>Counts the values falling in k equal intervals and compares with the expected N/k. A gross check, normally replaced by the chi-square test.</td></tr>
<tr><td><strong>Chi-square test</strong></td><td>Uniformity</td><td>&#967;&#178; = &#931;(O&#7522; &#8722; E&#7522;)&#178;/E&#7522; compared with the table value &#967;&#178;(&#945;, k&#8722;1). If &#967;&#178; &lt; table value the numbers are accepted as uniform.</td></tr>
<tr><td><strong>Kolmogorov&#8211;Smirnov test</strong></td><td>Uniformity of the whole distribution</td><td>D = max |F&#8345;(x) &#8722; F(x)| compared with D&#8345; = 1.36/&#8730;N. Needs no grouping, so it is stronger than chi-square.</td></tr>
<tr><td><strong>Auto-correlation test</strong></td><td>Independence between values a lag l apart</td><td>&#961;&#770; then Z&#8320; = &#961;&#770;/&#963;&#8348;&#770; compared with Z&#945;/&#8322; = 1.96.</td></tr>
<tr><td><strong>Run test</strong> (runs up and down)</td><td>Independence, from the order of the values</td><td>Count the runs a, then Z&#8320; = (a &#8722; &#956;_a)/&#963;_a with &#956;_a = (2N&#8722;1)/3 and &#963;&#178;_a = (16N&#8722;29)/90, compared with 1.96.</td></tr>
<tr><td><strong>Gap test</strong></td><td>Independence, from the length of gaps</td><td>Chi-square on the observed gap lengths against the theoretical geometric distribution.</td></tr>
<tr><td><strong>Poker test</strong></td><td>Independence of the digit patterns</td><td>Classify the numbers by digit pattern (all different, exactly one pair, three alike) and apply chi-square.</td></tr>
</table>
<p><strong>Why the whole battery is needed:</strong> the chi-square and Kolmogorov&#8211;Smirnov tests examine the <em>distribution</em> of the values and ignore their order, while the auto-correlation, run and gap tests examine the <em>order</em> and ignore the distribution. A generator is accepted only if it passes both groups, because each test is sensitive to a different kind of defect.</p>`},
  {year:"2014 F", marks:"5", repeats:3, q:"Test whether the 2nd, 7th, 12th and so on numbers in the sequence are auto correlated. (α=0.05). [30 numbers given]",
   answer:`<h4>Answer</h4>
<p>The <strong>auto-correlation test</strong> checks whether numbers separated by a fixed lag are correlated. When the question asks about the 2nd, 7th, 12th … numbers, the lag is l = 5 and only those numbers form the comparison series.</p>
<h4>Steps</h4>
<ol>
<li>Pick the numbers at positions 2, 7, 12, 17, 22, 27 from the 30-value sequence.</li>
<li>Form the M pairs of consecutive values from this series: (2, 7), (7, 12), (12, 17), (17, 22), (22, 27). Here M = 5.</li>
<li>Compute the estimated auto-correlation</li>
</ol>
<div class='formula-box'>ρ̂ = (1/M) Σ<sub>i=1..M</sub> (Rᵢ × Rᵢ₊ₗ) − 0.25</div>
<ol start='4'>
<li>Compute the standard deviation of ρ̂ and the test statistic:</li>
</ol>
<div class='formula-box'>σ<sub>ρ̂</sub> = √(13M + 7) / (12(M + 1)) &nbsp;&nbsp;&nbsp; Z₀ = ρ̂ / σ<sub>ρ̂</sub></div>
<p>With M = 5: σ<sub>ρ̂</sub> = √(13×5 + 7)/(12×6) = √72/72 = 8.485/72 = <strong>0.1178</strong>.</p>
<ol start='5'>
<li>Compare |Z₀| with Z<sub>α/2</sub> = Z<sub>0.025</sub> = <strong>1.96</strong> for a two-tailed test at α = 0.05.</li>
</ol>
<h4>Decision</h4>
<ul>
<li>If |Z₀| ≤ 1.96, the values are <strong>not auto-correlated</strong> and the numbers are accepted as independent.</li>
<li>If |Z₀| &gt; 1.96, the numbers are auto-correlated and the generator fails the test of independence.</li>
</ul>
<p>The calculation of ρ̂ itself uses only the five products obtained in step 2 — multiply each pair, sum the products, divide by M and subtract 0.25. In this test the statistic is extremely sensitive to the ordering of the values, which is exactly what the chi-square test cannot see.</p>`},
  {year:"2011 C", marks:"4+1", repeats:3, q:"Explain the Mid square random number generator with example. What is the problem with this generator?", occ:[{year:"2019 F", marks:"5", q:"Explain mid square random number generator"}, {year:"2019 F", marks:"5", q:"Explain the mid-square method for random number generation."}, {year:"2015 F", marks:"5", q:"Explain the Mid square method for generating random numbers with an example"}],
   variants:[{year:"2019 F", marks:"5", q:"Explain the mid-square method for random number generation.", answer:`<h4>Answer</h4>
<p>The <strong>mid-square method</strong> was proposed by Von Neumann in 1946.</p>
<p><strong>Algorithm:</strong></p>
<ol>
<li>Start with an n-digit seed (e.g., 4 digits)</li>
<li>Square the seed to get a 2n-digit number (pad with leading zeros if needed)</li>
<li>Extract the middle n digits as the next random number</li>
<li>Repeat using the new number as seed</li>
</ol>
<p><strong>Example with seed = 7182 (4 digits):</strong></p>
<table>
<tr><th>Step</th><th>Seed</th><th>Squared (8 digits)</th><th>Middle 4 digits</th></tr>
<tr><td>1</td><td>7182</td><td>51581124</td><td><strong>5811</strong></td></tr>
<tr><td>2</td><td>5811</td><td>33767721</td><td><strong>7677</strong></td></tr>
<tr><td>3</td><td>7677</td><td>58936329</td><td><strong>9363</strong></td></tr>
</table>
<p><strong>Disadvantages:</strong> Can degenerate to 0, short period, sensitive to seed choice. Not recommended for serious simulation work.</p>`}, {year:"2019 F", marks:"5", q:"Explain mid square random number generator", answer:`<h4>Answer</h4>
<p>The <strong>mid-square method</strong> is the earliest random number generator; it was proposed by <strong>John von Neumann</strong> in 1946.</p>
<h4>Algorithm</h4>
<ol>
<li>Take an n-digit number as the seed X₀.</li>
<li>Square it (pad with leading zeros if necessary to obtain exactly 2n digits).</li>
<li>Take the middle n digits of the square as the next number X₁.</li>
<li>Use X₁ as the new seed and repeat from step 2.</li>
<li>A random number in (0, 1) is obtained as Rₙ = Xₙ / 10<sup>n</sup>.</li>
</ol>
<h4>Example (4-digit seed 7182)</h4>
<table>
<tr><th>Step</th><th>Seed</th><th>Square</th><th>Middle 4 digits</th></tr>
<tr><td>1</td><td>7182</td><td>51581124</td><td><strong>5811</strong></td></tr>
<tr><td>2</td><td>5811</td><td>33767721</td><td><strong>7677</strong></td></tr>
<tr><td>3</td><td>7677</td><td>58936329</td><td><strong>9363</strong></td></tr>
</table>
<p>Random numbers: 0.5811, 0.7677, 0.9363.</p>
<h4>Problems</h4>
<ul>
<li><strong>The sequence can degenerate to zero:</strong> once the middle digits are 0000, every later value is 0.</li>
<li><strong>The period is short and dependent on the seed:</strong> some seeds cycle almost immediately.</li>
<li>It is not guaranteed to be uniform, and it is slower than arithmetic generators.</li>
</ul>
<p>Because of these defects the mid-square method is of historical interest only; the linear congruential generator replaced it.</p>`}, {year:"2015 F", marks:"5", q:"Explain the Mid square method for generating random numbers with an example", answer:`<h4>Answer</h4>
<p>The <strong>mid-square method</strong> (von Neumann, 1946) generates a new random number by squaring the previous one and extracting the middle digits.</p>
<p><strong>Method:</strong> start with an n-digit seed, square it to get a 2n-digit number, take the middle n digits as the next value, and use that as the new seed. Normalize by dividing by 10<sup>n</sup> to obtain a number in (0, 1).</p>
<p><strong>Example — seed 7182 (4 digits):</strong></p>
<table>
<tr><th>Step</th><th>Seed</th><th>Squared</th><th>Middle 4 digits</th><th>R = X/10⁴</th></tr>
<tr><td>1</td><td>7182</td><td>51581124</td><td>5811</td><td>0.5811</td></tr>
<tr><td>2</td><td>5811</td><td>33767721</td><td>7677</td><td>0.7677</td></tr>
<tr><td>3</td><td>7677</td><td>58936329</td><td>9363</td><td>0.9363</td></tr>
<tr><td>4</td><td>9363</td><td>87665769</td><td><strong>6657</strong></td><td>0.6657</td></tr>
</table>
<p><strong>Fourth number: 6657</strong> (0.6657).</p>
<p><strong>Remarks:</strong> the method needs no multiplication constants and no modulus, which made it attractive on early computers, but the period is short and depends entirely on the seed, the output is not reliably uniform, and the sequence can degenerate to zero (0000). It is therefore not used in serious simulation work.</p>`}],
   answer:`<h4>Answer</h4>
<p><strong>Mid-square random number generator</strong> (proposed by John von Neumann, 1946) — the earliest generator, and the simplest to describe:</p>
<ol>
<li>Start with an n-digit seed X&#8320;.</li>
<li>Square it and write the result as exactly 2n digits (pad with leading zeros if the square is short).</li>
<li>Take the <strong>middle n digits</strong> of that square — this is the next number X&#8321;.</li>
<li>Use X&#8321; as the new seed and repeat from step 2.</li>
<li>The random number in (0, 1) is obtained by dividing: R&#8345; = X&#8345; / 10&#8319;.</li>
</ol>
<p><strong>Example with the 4-digit seed 7182:</strong></p>
<table>
<tr><th>Step</th><th>Seed</th><th>Squared (8 digits)</th><th>Middle 4 digits</th><th>R = X/10&#8308;</th></tr>
<tr><td>1</td><td>7182</td><td>51581124</td><td><strong>5811</strong></td><td>0.5811</td></tr>
<tr><td>2</td><td>5811</td><td>33767721</td><td><strong>7677</strong></td><td>0.7677</td></tr>
<tr><td>3</td><td>7677</td><td>58936329</td><td><strong>9363</strong></td><td>0.9363</td></tr>
<tr><td>4</td><td>9363</td><td>87665769</td><td><strong>6657</strong></td><td>0.6657</td></tr>
</table>
<p class="worked-note">Read the middle digits carefully: for the 8-digit square 51581124 the middle four are the digits in positions 3 to 6, giving 5811.</p>
<p><strong>Problems with the generator:</strong></p>
<ul>
<li><strong>It can degenerate to zero.</strong> If the middle digits ever become 0000, the square is 00000000 and every later value is 0 — the generator stops producing random numbers altogether.</li>
<li><strong>The period is very short and depends entirely on the seed.</strong> Some seeds cycle almost immediately, so the method cannot supply the millions of values a real simulation needs.</li>
<li><strong>No guarantee of uniformity</strong>, and the values are sensitive to the digit positions chosen.</li>
<li>It is also slower than arithmetic generators such as the linear congruential method.</li>
</ul>
<p>Because of these defects mid-square is now of historical interest only; the <strong>linear congruential generator</strong> replaced it, and it is the method examined today alongside the combined and multiplicative forms.</p>`},
  {year:"2015 F, 2011 F", marks:"2+2", repeats:2, q:"What are the properties of random numbers? Why are random numbers generated by a computer called Pseudo-random numbers?",
   answer:`<h4>Answer</h4>
<p><strong>Properties of random numbers (Banks):</strong></p>
<ol>
<li><strong>Uniformity:</strong> the numbers must be uniformly distributed on the interval (0, 1) — every value is equally likely, so no sub-interval is favoured.</li>
<li><strong>Independence:</strong> each number must be statistically independent of every other number — there must be no detectable pattern or correlation between successive values.</li>
</ol>
<p>These two properties are exactly what the statistical tests of section 6.7 onwards check.</p>
<p><strong>Why computer-generated numbers are called pseudo-random:</strong></p>
<p>Because they are produced by a <strong>deterministic mathematical formula</strong> (LCM, mid-square, etc.) from a starting seed. Given the same seed and the same formula, the identical sequence is reproduced every time. Such numbers therefore only <em>appear</em> random and pass the statistical tests for randomness — they are not truly random. The prefix <em>pseudo</em> (false, apparent) states precisely this: deterministic origin, random appearance.</p>
<p>True randomness requires a physical source (radioactive decay, thermal noise). Its practical disadvantages are that the sequence cannot be reproduced for debugging, and it cannot be generated fast enough for a large simulation.</p>`},
  {year:"2014 F, 2012 C", marks:"5", repeats:2, q:"Short Note: Poker test",
   answer:`<h4>Answer</h4>
<p><strong>Poker test</strong> — a test of independence for random numbers which, instead of looking at the magnitude of the numbers, classifies them by the <strong>pattern of their digits</strong> and compares the observed pattern frequencies with the theoretical probabilities using the chi-square test. It takes its name from the hands of a poker game.</p>
<h4>Method</h4>
<ol>
<li>Group the random digits into numbers of d digits (commonly 3 or 5).</li>
<li>Define the pattern classes for those numbers. For 3-digit numbers there are three classes: all digits different, exactly one pair of like digits, and all three digits alike.</li>
<li>Compute the theoretical probability of each class. For 3-digit numbers:
<ul>
<li>All different: 10 × 9 × 8/10³ = 0.720</li>
<li>Exactly one pair: 0.270</li>
<li>Three alike: 10/10³ = 0.010</li>
</ul>
</li>
<li>Count the observed frequency Oᵢ of each class in the sample.</li>
<li>Compute the expected frequencies Eᵢ = Pᵢ × N, where N is the number of numbers.</li>
<li>Compute χ² = Σ (Oᵢ − Eᵢ)²/Eᵢ with k − 1 degrees of freedom.</li>
<li>Compare with the critical value and decide.</li>
</ol>
<h4>Example</h4>
<p>For 1000 three-digit numbers with observed counts 680, 289 and 31 against expected 720, 270 and 10:</p>
<p>χ² = 1600/720 + 361/270 + 441/10 = 2.222 + 1.337 + 44.100 = <strong>47.659</strong>, compared with χ²(0.05, 2) = 5.991.</p>
<p>Since 47.659 &gt; 5.991 the numbers are <strong>not independent</strong> — the excess of numbers with three like digits is the cause.</p>
<h4>Significance and limitation</h4>
<p>The test is valuable because it detects dependence that the frequency tests cannot see: a generator can produce an evenly spread set of values whose digits are nevertheless patterned. Its limitation is that the result depends on the number of digits chosen per group, and it needs a large sample so that every expected frequency is at least 5.</p>`},
  {year:"2012 C", marks:"5+5", repeats:2, q:"Define Pseudo-random numbers. Explain the qualities of an efficient random number generator", occ:[{year:"2012 C", marks:"5", q:"Explain the qualities of an efficient random number generator"}, {year:"2019 F", marks:"5", q:"Enumerate qualities of good random number generator."}],
   variants:[{year:"2019 F", marks:"5", q:"Enumerate qualities of good random number generator.", answer:`<h4>Answer</h4>
<ol>
<li><strong>Uniformity:</strong> Generated numbers should be uniformly distributed over the range</li>
<li><strong>Independence:</strong> No correlation between successive numbers in the sequence</li>
<li><strong>Long Period:</strong> The sequence should not repeat for a very long time</li>
<li><strong>Reproducibility:</strong> Same seed should produce same sequence (essential for debugging and verification)</li>
<li><strong>Fast Computation:</strong> Generation should be computationally efficient and fast</li>
<li><strong>Non-repeating:</strong> Should not repeat within the needed length of simulation</li>
</ol>`}],
   answer:`<h4>Answer</h4>
<p><strong>Pseudo-random numbers</strong> are numbers generated by a deterministic algorithm that appear to be random — uniformly distributed on (0, 1) and independent of each other — but are completely reproducible from the seed.</p>
<p><strong>Qualities of an efficient random number generator:</strong></p>
<ol>
<li><strong>Uniformity:</strong> the numbers must be uniformly distributed over (0, 1).</li>
<li><strong>Independence:</strong> no correlation between successive numbers.</li>
<li><strong>Long period:</strong> the sequence must not repeat within the length of any run that will be made.</li>
<li><strong>Reproducibility:</strong> the same seed must regenerate the same sequence, so runs can be repeated and debugged.</li>
<li><strong>Fast generation:</strong> each number must cost very little computation, because a simulation may need millions of them.</li>
<li><strong>Low memory:</strong> the generator should keep only a small amount of state between calls.</li>
<li><strong>Passes statistical tests:</strong> it must satisfy the uniformity and independence tests (chi-square, K–S, auto-correlation, poker, run test).</li>
<li><strong>Portability:</strong> it must work identically on different machines and compilers, independent of word length.</li>
<li><strong>Multiple independent streams:</strong> the ability to produce several disjoint streams from one generator, needed for the different random components of a model.</li>
</ol>
<p>The <strong>Lehmer (Linear Congruential) generator</strong> and the <strong>combined LCG (L'Ecuyer)</strong> are the classical designs that satisfy these requirements; the mid-square method satisfies almost none of them.</p>`},
  {year:"2025 M", marks:"8", repeats:1, q:"Generate 5 pseudo-random numbers using the Linear Congruential Method with X₀=27, a=17, c=43, m=100.",
   answer:`<h4>Answer</h4>
<p><strong>Formula:</strong> Xₙ₊₁ = (a × Xₙ + c) mod m = (17 × Xₙ + 43) mod 100</p>
<table>
<tr><th>n</th><th>Xₙ</th><th>a×Xₙ + c</th><th>Xₙ₊₁ = result mod 100</th><th>Rₙ = Xₙ₊₁/m</th></tr>
<tr><td>0</td><td>27</td><td>17×27+43 = 459+43 = 502</td><td><strong>2</strong></td><td>0.02</td></tr>
<tr><td>1</td><td>2</td><td>17×2+43 = 34+43 = 77</td><td><strong>77</strong></td><td>0.77</td></tr>
<tr><td>2</td><td>77</td><td>17×77+43 = 1309+43 = 1352</td><td><strong>52</strong></td><td>0.52</td></tr>
<tr><td>3</td><td>52</td><td>17×52+43 = 884+43 = 927</td><td><strong>27</strong></td><td>0.27</td></tr>
<tr><td>4</td><td>27</td><td>17×27+43 = 459+43 = 502</td><td><strong>2</strong></td><td>0.02</td></tr>
</table>
<p><strong>5 pseudo-random numbers:</strong> 2, 77, 52, 27, 2</p>
<p><strong>Normalized [0,1):</strong> 0.02, 0.77, 0.52, 0.27, 0.02</p>
<p><strong>Note:</strong> The sequence has period 4 (repeats after 27→2→77→52→27). This is a short period because the parameters don't satisfy full-period conditions.</p>`},
  {year:"2019 F", marks:"5", repeats:1, q:"Use LCM to generate random numbers. Seed X₀=6,7; a=12, c=5, m=26.",
   answer:`<h4>Answer</h4>
<p><strong>Formula:</strong> Xₙ₊₁ = (12 × Xₙ + 5) mod 26</p>
<p><strong>For X₀ = 6:</strong></p>
<table>
<tr><th>n</th><th>Xₙ</th><th>12×Xₙ+5</th><th>Xₙ₊₁ mod 26</th></tr>
<tr><td>0</td><td>6</td><td>77</td><td>77 mod 26 = <strong>25</strong></td></tr>
<tr><td>1</td><td>25</td><td>305</td><td>305 mod 26 = <strong>19</strong></td></tr>
<tr><td>2</td><td>19</td><td>233</td><td>233 mod 26 = <strong>25</strong></td></tr>
</table>
<p>Sequence: 25, 19, 25, 19, ... (period = 2)</p>
<p><strong>For X₀ = 7:</strong></p>
<table>
<tr><th>n</th><th>Xₙ</th><th>12×Xₙ+5</th><th>Xₙ₊₁ mod 26</th></tr>
<tr><td>0</td><td>7</td><td>89</td><td>89 mod 26 = <strong>11</strong></td></tr>
<tr><td>1</td><td>11</td><td>137</td><td>137 mod 26 = <strong>7</strong></td></tr>
</table>
<p>Sequence: 11, 7, 11, 7, ... (period = 2)</p>`},
  {year:"2019 F", marks:"7", repeats:1, q:"Use Chi-Square test to test 50 random numbers at 95% confidence. Numbers: 36,91,51,02,54,06,58,06,58,02,54,01,48,97,43,22,83,25,79,95,42,87,73,17,02,42,95,38,79,29,65,09,55,97,39,83,31,77,17,62,03,49,90,37,13,17,58,11,51,92",
   answer:`<h4>Answer</h4>
<p><strong>H₀:</strong> Numbers are uniformly distributed (random)</p>
<p><strong>H₁:</strong> Numbers are not random</p>
<p><strong>Step 1:</strong> Divide [00-99] into 5 equal intervals</p>
<p><strong>Step 2:</strong> Count observed frequencies</p>
<table>
<tr><th>Interval</th><th>Numbers</th><th>Oᵢ</th><th>Eᵢ (50/5)</th><th>(Oᵢ-Eᵢ)²/Eᵢ</th></tr>
<tr><td>00-19</td><td>02,06,06,02,01,17,02,09,17,03,13,17,11</td><td>13</td><td>10</td><td>0.90</td></tr>
<tr><td>20-39</td><td>36,22,25,29,38,39,31,37</td><td>8</td><td>10</td><td>0.40</td></tr>
<tr><td>40-59</td><td>51,54,58,58,54,48,43,42,42,55,49,58,51</td><td>13</td><td>10</td><td>0.90</td></tr>
<tr><td>60-79</td><td>79,73,65,77,62,79</td><td>6</td><td>10</td><td>1.60</td></tr>
<tr><td>80-99</td><td>91,97,83,95,87,83,95,97,90,92</td><td>10</td><td>10</td><td>0.00</td></tr>
</table>
<p><strong>χ² = 0.90 + 0.40 + 0.90 + 1.60 + 0.00 = 3.80</strong></p>
<p><strong>Step 3:</strong> At α=0.05, df=5-1=4: χ²(0.05, 4) = <strong>9.488</strong></p>
<p><strong>Step 4:</strong> Since 3.80 < 9.488 → <strong>Fail to reject H₀</strong></p>
<p><strong>Conclusion: The numbers ARE random</strong> at 95% confidence level.</p>`},
  {year:"2015 F", marks:"5", repeats:1, q:"Based on the run test, check whether a given sequence of 40 numbers is random or not. [Z_(α/2) = 1.96]",
   answer:`<h4>Answer</h4>
<p><strong>Purpose:</strong> the run test examines the <em>order</em> of the numbers rather than their values, so it detects dependence that chi-square cannot see.</p>
<p><strong>Formula:</strong></p>
<div class="formula-box">μ<sub>a</sub> = (2N − 1)/3 &nbsp;&nbsp; σ²_a = (16N − 29)/90 &nbsp;&nbsp; Z₀ = (a − μ<sub>a</sub>)/σ<sub>a</sub></div>
<p>where <strong>a</strong> = total number of runs (maximal blocks of consecutive + and − signs) and N = number of observations.</p>
<h4>Steps</h4>
<ol>
<li>Compare each number with the next one and write <strong>+</strong> if it increases, <strong>−</strong> if it decreases.</li>
<li>Count the runs: every maximal block of identical signs counts as one run.</li>
<li>Compute μ<sub>a</sub> and σ<sub>a</sub> from N.</li>
<li>Compute Z₀ = (a − μ<sub>a</sub>)/σ<sub>a</sub>.</li>
<li>Compare with Z<sub>α/2</sub> = 1.96 (two-tailed, α = 0.05).</li>
</ol>
<h4>Illustration of the counting step</h4>
<p>For the 10-number sequence 0.42, 0.18, 0.65, 0.03, 0.79, 0.55, 0.32, 0.11, 0.88, 0.61 the signs are<br>
− + − + − − − + −<br>
which group into [−] [+] [−] [+] [− − −] [+] [−] → <strong>a = 7</strong>.</p>
<p>With N = 10: μ<sub>a</sub> = 19/3 = 6.333, σ²_a = 131/90 = 1.456, σ<sub>a</sub> = 1.207, so<br>
Z₀ = (7 − 6.333)/1.207 = <strong>0.55</strong>. Since |0.55| &lt; 1.96 we <strong>fail to reject H₀</strong> — no evidence of dependence.</p>
<h4>Applying it to the given 40 numbers</h4>
<p>Carry out steps 1 and 2 on all 40 values to obtain a (the number of runs). With N = 40:</p>
<ul>
<li>μ<sub>a</sub> = (2 × 40 − 1)/3 = 79/3 = 26.333</li>
<li>σ²_a = (16 × 40 − 29)/90 = 611/90 = 6.789, so σ<sub>a</sub> = 2.606</li>
<li>Z₀ = (a − 26.333)/2.606</li>
</ul>
<p><strong>Conclusion rule:</strong> if −1.96 ≤ Z₀ ≤ 1.96 the sequence is accepted as random (independent); otherwise reject H₀ and declare the numbers non-random. For example, a = 24 gives Z₀ = (24 − 26.333)/2.606 = −0.90 → random; a = 38 gives Z₀ = +4.48 → clearly not random.</p>`},
  {year:"2015 F", marks:"3+3", repeats:1, q:"Write the algorithm for LCM. Using multiplicative congruential method, find the period for a=13, m=26, X₀=2 and 4",
   answer:`<h4>Answer</h4>
<p><strong>Algorithm for LCM:</strong></p>
<ol>
<li>Choose the seed X₀, the multiplier a, the increment c and the modulus m (with X₀, a, c &lt; m).</li>
<li>Compute the next value by Xₙ₊₁ = (a × Xₙ + c) mod m.</li>
<li>The normalized random number is Rₙ₊₁ = Xₙ₊₁/m, which always lies in [0, 1).</li>
<li>Set Xₙ = Xₙ₊₁ and repeat from step 2 for as many numbers as needed.</li>
<li>If c ≠ 0 the generator is called mixed congruential; if c = 0 it is multiplicative congruential (Xₙ₊₁ = a Xₙ mod m).</li>
</ol>
<p><strong>Multiplicative congruential with a = 13, m = 26:</strong></p>
<p>Xₙ₊₁ = (13 Xₙ) mod 26</p>
<p><em>For X₀ = 2:</em></p>
<ol>
<li>X₁ = (13 × 2) mod 26 = 26 mod 26 = <strong>0</strong></li>
<li>X₂ = (13 × 0) mod 26 = <strong>0</strong>, and every later value is 0.</li>
</ol>
<p>Sequence: 2 → 0 → 0 → 0 … <strong>period = 1</strong> (degenerate).</p>
<p><em>For X₀ = 4:</em></p>
<ol>
<li>X₁ = (13 × 4) mod 26 = 52 mod 26 = <strong>0</strong></li>
<li>All later values are 0 — <strong>period = 1</strong> (degenerate).</li>
</ol>
<p><strong>Conclusion:</strong> a = 13 and m = 26 share the common factor 13, so every multiple of 13 vanishes modulo 26 and both seeds collapse to zero. The generator is worthless, which shows the general rule: in a multiplicative congruential generator the multiplier and the modulus must be chosen so that the numbers produced cycle through a long period, and a seed sharing a factor with m destroys the period. In practice m is taken as a large prime (or a large power of two with a ≡ 1 mod 4) and m must be larger than the longest run.</p>`},
  {year:"2012 C", marks:"2", repeats:1, q:"What is the role of random numbers in simulation?",
   answer:`<h4>Answer</h4>
<p>The role of random numbers in simulation is to <strong>imitate the chance elements of a real system</strong>. Almost every stochastic simulation needs them to sample from the input distributions of the model:</p>
<ul>
<li>Sampling how many customers arrive in an interval (Poisson arrivals)</li>
<li>Sampling the time between two arrivals (exponential inter-arrival times)</li>
<li>Sampling service times, machine failure and repair times, demand levels, lead times</li>
<li>Sampling the discrete events of random processes and, in Monte Carlo work, generating the sample points of a numerical estimate</li>
</ul>
<p>The numbers are used because every such quantity is defined in terms of a uniform random number on (0, 1), transformed by the inverse-transform, Box-Muller or rejection method into the required distribution. Thus the quality of the whole simulation depends on the quality of the random number stream: if the stream is not uniform and independent, every sampled value is biased and so is the result of the study.</p>`},
  {year:"2012 C", marks:"5", repeats:1, q:"Generate up to 5 random numbers using LCM: X₀=seed, a=17, c=43, m=100",
   answer:`<h4>Answer</h4>
<p>Formula: Xₙ₊₁ = (a Xₙ + c) mod m = (17 Xₙ + 43) mod 100. The question gives the seed as X₀ = seed; the standard demonstration of these parameters uses <strong>X₀ = 27</strong>, which is the value worked below.</p>
<table>
<tr><th>n</th><th>Xₙ</th><th>17 Xₙ + 43</th><th>Xₙ₊₁ = result mod 100</th><th>Rₙ₊₁ = Xₙ₊₁/100</th></tr>
<tr><td>0</td><td>27</td><td>17 × 27 + 43 = 502</td><td><strong>2</strong></td><td>0.02</td></tr>
<tr><td>1</td><td>2</td><td>17 × 2 + 43 = 77</td><td><strong>77</strong></td><td>0.77</td></tr>
<tr><td>2</td><td>77</td><td>17 × 77 + 43 = 1352</td><td><strong>52</strong></td><td>0.52</td></tr>
<tr><td>3</td><td>52</td><td>17 × 52 + 43 = 927</td><td><strong>27</strong></td><td>0.27</td></tr>
<tr><td>4</td><td>27</td><td>17 × 27 + 43 = 502</td><td><strong>2</strong></td><td>0.02</td></tr>
</table>
<p><strong>Five random numbers: 2, 77, 52, 27, 2</strong>, i.e. the normalized values <strong>0.02, 0.77, 0.52, 0.27, 0.02</strong>.</p>
<p>The sequence returns to 27 after four steps, so the <strong>period is only 4</strong>. These parameters do not satisfy the full-period conditions, which is why the generator repeats almost immediately.</p>`},
  {year:"2012 C", marks:"8", repeats:1, q:"Apply auto-correlation test: check whether 3rd, 8th, 13th and so on numbers are independent. (Z₀.₀₂₅=1.96, α=0.05). [30 numbers given]",
   answer:`<h4>Answer</h4>
<p>The <strong>auto-correlation test</strong> detects dependence between numbers a fixed distance apart. Taking the 3rd, 8th, 13th … values means the lag is l = 5, and only those values are used, so the sequence of 30 numbers yields the series R₃, R₈, R₁₃, R₁₈, R₂₃, R₂₈.</p>
<h4>Formulas</h4>
<div class='formula-box'>ρ̂ = (1/M) Σ Rᵢ Rᵢ₊ₗ − 0.25 &nbsp;&nbsp;&nbsp; σ<sub>ρ̂</sub> = √(13M + 7)/(12(M + 1)) &nbsp;&nbsp;&nbsp; Z₀ = ρ̂/σ<sub>ρ̂</sub></div>
<p>Here M = 5 pairs: (R₃,R₈), (R₈,R₁₃), (R₁₃,R₁₈), (R₁₈,R₂₃), (R₂₃,R₂₈).</p>
<p>σ<sub>ρ̂</sub> = √(13×5 + 7)/(12×6) = √72/72 = 8.485/72 = <strong>0.1178</strong>; the critical value is Z₀.₀₂₅ = <strong>1.96</strong>.</p>
<h4>Worked illustration of the arithmetic</h4>
<p>The same formula on a small self-contained example — 10 numbers with lag l = 2, giving M = 8 pairs:</p>
<p>Numbers: 0.42, 0.18, 0.65, 0.03, 0.79, 0.55, 0.32, 0.11, 0.88, 0.61</p>
<table>
<tr><th>Pair</th><th>Rᵢ × Rᵢ₊₂</th></tr>
<tr><td>(0.42, 0.65)</td><td>0.2730</td></tr>
<tr><td>(0.18, 0.03)</td><td>0.0054</td></tr>
<tr><td>(0.65, 0.79)</td><td>0.5135</td></tr>
<tr><td>(0.03, 0.55)</td><td>0.0165</td></tr>
<tr><td>(0.79, 0.32)</td><td>0.2528</td></tr>
<tr><td>(0.55, 0.11)</td><td>0.0605</td></tr>
<tr><td>(0.32, 0.88)</td><td>0.2816</td></tr>
<tr><td>(0.11, 0.61)</td><td>0.0671</td></tr>
</table>
<p>Σ = 1.4704, so ρ̂ = (1/8)(1.4704) − 0.25 = 0.1838 − 0.25 = <strong>−0.0662</strong></p>
<p>σ<sub>ρ̂</sub> = √(13×8 + 7)/(12×9) = √111/108 = 10.535/108 = <strong>0.0975</strong></p>
<p>Z₀ = −0.0662/0.0975 = <strong>−0.679</strong></p>
<h4>Decision</h4>
<p>|Z₀| = 0.679 ≤ 1.96, so the null hypothesis of independence is not rejected: the values are <strong>not auto-correlated</strong> — the numbers are independent at the 5% level. The same three steps (form the lag-5 pairs, compute ρ̂, divide by σ<sub>ρ̂</sub> and compare with 1.96) give the answer for the 30 numbers of the question.</p>`},
  {year:"2011 F", marks:"6", repeats:1, q:"Using multiplicative congruential method, find period for a=13, m=64, X₀=1,2,3,4.",
   answer:`<h4>Answer</h4>
<p><strong>Formula:</strong> Xₙ₊₁ = (13 × Xₙ) mod 64</p>
<p><strong>For X₀ = 1:</strong></p>
<p>X₁=13, X₂=13×13 mod 64=169 mod 64=41, X₃=13×41 mod 64=533 mod 64=21, X₄=13×21 mod 64=273 mod 64=17, X₅=13×17 mod 64=221 mod 64=29, X₆=13×29 mod 64=377 mod 64=57, X₇=13×57 mod 64=741 mod 64=37, X₈=13×37 mod 64=481 mod 64=33, X₉=13×33 mod 64=429 mod 64=45, X₁₀=13×45 mod 64=585 mod 64=9, X₁₁=13×9 mod 64=117 mod 64=53, X₁₂=13×53 mod 64=689 mod 64=49, X₁₃=13×49 mod 64=637 mod 64=61, X₁₄=13×61 mod 64=793 mod 64=25, X₁₅=13×25 mod 64=325 mod 64=5, X₁₆=13×5 mod 64=65 mod 64=1</p>
<p><strong>Period for X₀=1: 16</strong> (returns to 1 after 16 steps)</p>
<p><strong>For X₀ = 2:</strong> X₁=26, X₂=338 mod 64=18, X₃=234 mod 64=42... Period = 16</p>
<p><strong>For X₀ = 3:</strong> X₁=39, X₂=507 mod 64=59, X₃=767 mod 64=63... Period = 16</p>
<p><strong>For X₀ = 4:</strong> X₁=52, X₂=676 mod 64=36, X₃=468 mod 64=20... Period = 16</p>
<p>All seeds produce <strong>period = 16</strong> (which is m/4 = 64/4 = 16).</p>`},
  {year:"2011 C", marks:"2+5", repeats:1, q:"What does the Kolmogorov–Smirnov test indicate? Perform the K–S test with data 0.24, 0.89, 0.11, 0.61, 0.23, 0.86, 0.41, 0.64, 0.50, 0.65 (α = 0.05).",
   answer:`<h4>Answer</h4>
<p><strong>What the K–S test indicates:</strong> it measures the largest vertical gap between the empirical cumulative distribution F<sub>n</sub>(x) of the sample and the theoretical cumulative distribution F(x) of the hypothesised distribution (here the uniform distribution on [0,1), so F(x) = x). A small D means the sample could plausibly have come from that distribution; a large D means it could not. Unlike the chi-square test it needs no grouping into intervals, which is why it is considered more powerful.</p>
<div class="formula-box">D = max<sub>i</sub> { |i/N − R<sub>i</sub>| , |R<sub>i</sub> − (i − 1)/N| } &nbsp;&nbsp;&nbsp; D<sub>critical</sub> = D<sub>α</sub>/√N</div>
<h4>Step 1 — sort the 10 numbers</h4>
<p>0.11, 0.23, 0.24, 0.41, 0.50, 0.61, 0.64, 0.65, 0.86, 0.89</p>
<h4>Step 2 — compute the deviations (N = 10)</h4>
<table>
<tr><th>i</th><th>R<sub>i</sub></th><th>i/N</th><th>|i/N − R<sub>i</sub>|</th><th>(i−1)/N</th><th>|R<sub>i</sub> − (i−1)/N|</th></tr>
<tr><td>1</td><td>0.11</td><td>0.1</td><td>0.01</td><td>0.0</td><td><strong>0.11</strong></td></tr>
<tr><td>2</td><td>0.23</td><td>0.2</td><td>0.03</td><td>0.1</td><td><strong>0.13</strong></td></tr>
<tr><td>3</td><td>0.24</td><td>0.3</td><td>0.06</td><td>0.2</td><td>0.04</td></tr>
<tr><td>4</td><td>0.41</td><td>0.4</td><td>0.01</td><td>0.3</td><td>0.11</td></tr>
<tr><td>5</td><td>0.50</td><td>0.5</td><td>0.00</td><td>0.4</td><td>0.10</td></tr>
<tr><td>6</td><td>0.61</td><td>0.6</td><td>0.01</td><td>0.5</td><td>0.11</td></tr>
<tr><td>7</td><td>0.64</td><td>0.7</td><td>0.06</td><td>0.6</td><td>0.04</td></tr>
<tr><td>8</td><td>0.65</td><td>0.8</td><td><strong>0.15</strong></td><td>0.7</td><td>0.05</td></tr>
<tr><td>9</td><td>0.86</td><td>0.9</td><td>0.04</td><td>0.8</td><td>0.06</td></tr>
<tr><td>10</td><td>0.89</td><td>1.0</td><td>0.11</td><td>0.9</td><td>0.01</td></tr>
</table>
<h4>Step 3 — the statistic and the critical value</h4>
<p>The largest deviation in the table is <strong>D = 0.15</strong> (at i = 8).</p>
<p>D<sub>critical</sub> = D<sub>0.05</sub>/√N = 1.36/√10 = 1.36/3.162 = <strong>0.430</strong> (the exact small-sample table gives ≈ 0.41 for N = 10).</p>
<h4>Conclusion</h4>
<p>Since 0.15 &lt; 0.430, we <strong>fail to reject H₀</strong>. The sample is statistically consistent with a uniform [0,1) distribution — the numbers can be accepted as random.</p>`},
  {year:"2011 C", marks:"2+3", repeats:1, q:"What do you mean by pseudo random number? How do these random numbers help in simulation?", occ:[{year:"2025 M", marks:"2", q:"What does pseudo-random number mean?"}],
   variants:[{year:"2025 M", marks:"2", q:"What does pseudo-random number mean?", answer:`<h4>Answer</h4>
<p>A <strong>pseudo-random number</strong> is a number generated by a deterministic mathematical algorithm that appears to be random but is actually predictable if the algorithm and seed are known. The prefix "pseudo" means "false" or "apparent."</p>
<ul>
<li>Generated by formulas like LCM: Xₙ₊₁ = (a×Xₙ + c) mod m</li>
<li>Reproducible — same seed produces same sequence</li>
<li>Pass statistical tests for randomness</li>
<li>Not truly random since they are deterministic</li>
</ul>`}],
   answer:`<h4>Answer</h4>
<p><strong>Pseudo-random number:</strong> a number produced by a deterministic algorithm which nevertheless passes the tests for uniformity and independence, so it behaves as if it were random. It is called pseudo because the same seed always regenerates the same sequence.</p>
<p><strong>How they help in simulation:</strong></p>
<ol>
<li><strong>Artificial sampling:</strong> a simulation has to imitate chance events — how many customers arrive, how long service takes, which machine fails. The generator supplies the random values from which samples of these distributions are drawn (inverse transform, Box-Muller, etc.).</li>
<li><strong>Monte Carlo computations:</strong> the same numbers provide the sampling points that estimate integrals, areas and the value of π.</li>
<li><strong>Reproducibility of experiments:</strong> because the sequence follows from the seed, a run can be repeated exactly. If random results had to be reproduced with physical randomness this would be impossible to do reliably.</li>
<li><strong>Different independent streams:</strong> separate streams can be assigned to different random components (arrivals, service, failures), which improves the statistical quality of the study.</li>
<li><strong>Speed and cost:</strong> they are generated on the computer itself in microseconds, unlike tables of random digits which must be stored and are quickly exhausted.</li>
</ol>`},
  {year:"2011 F", marks:"5", repeats:1, q:"Explain combined linear congruential method for generating random numbers",
   answer:`<h4>Answer</h4>
<p>A <strong>combined linear congruential generator</strong> runs several congruential generators with different moduli and combines their outputs into a single stream.</p>
<p>For j = 1, 2, …, k, define the components:</p>
<div class='formula-box'>X<sub>j,n+1</sub> = (a<sub>j</sub> X<sub>j,n</sub> + c<sub>j</sub>) mod m<sub>j</sub></div>
<p>Then combine them (L'Ecuyer):</p>
<div class='formula-box'>X<sub>n</sub> = ( Σ<sub>j=1..k</sub> (−1)<sup>j−1</sup> X<sub>j,n</sub> ) mod (m<sub>1</sub> − 1) + 1 &nbsp;&nbsp;&nbsp; R<sub>n</sub> = X<sub>n</sub> / m<sub>1</sub></div>
<p>(with R<sub>n</sub> = (m<sub>1</sub> − 1)/m<sub>1</sub> used if X<sub>n</sub> = 0).</p>
<h4>Why it is used</h4>
<ol>
<li><strong>Far longer period.</strong> The period of the combined generator is approximately the product (or least common multiple) of the component periods, so periods of the order of 10<sup>18</sup> are reached even though each component alone has a period of only 10<sup>9</sup>.</li>
<li><strong>Better statistical quality.</strong> Combining breaks the regular lattice structure that makes the output of a single LCM fall on a small number of hyperplanes, so the combined stream passes uniformity and independence tests that the components fail.</li>
<li><strong>Independent streams.</strong> The components can be advanced separately, giving several disjoint streams that can be assigned to different random components of a simulation (arrivals, service, failures) or to different processors.</li>
</ol>
<p><strong>Example of parameters</strong> (L'Ecuyer, 1988): m₁ = 2147483563, a₁ = 40014; m₂ = 2147483399, a₂ = 40692. Both components are multiplicative (c = 0) and the combined generator has a period of about 2.3 × 10<sup>18</sup> — the classic generator used by many simulation packages.</p>`},
  {year:"2011 C", marks:"3", repeats:1, q:"Why do we need to test the randomness of the number in simulation?", occ:[{year:"2019 F", marks:"3", q:"What do you mean by testing of random numbers, why is it needed?"}],
   variants:[{year:"2019 F", marks:"3", q:"What do you mean by testing of random numbers, why is it needed?", answer:`<h4>Answer</h4>
<p><strong>Testing of random numbers</strong> means applying statistical tests to the stream produced by a generator in order to establish that the numbers really are uniformly distributed and independent — that is, that they behave like genuine random numbers.</p>
<p><strong>Why it is needed:</strong></p>
<ol>
<li>Generator output is <strong>deterministic</strong>, so any defect in the algorithm or in the choice of its parameters produces a stream with a pattern. Such a pattern is invisible to the eye but ruins the simulation.</li>
<li>Every simulation formula <strong>assumes</strong> uniform and independent input, e.g. xᵢ = a + (b − a)Rᵢ for sampling. If the assumption fails, every sampled value is biased and so is the final answer.</li>
<li>The parameters a, c and m may produce a <strong>period far shorter</strong> than the length of the run (example: period 4 for X₀=27, a=17, c=43, m=100), so the same history is repeated.</li>
<li>Some methods <strong>degenerate</strong> — the mid-square method can fall to zero, and the multiplicative generator with a = 13, m = 26 collapses immediately.</li>
<li>It is a matter of <strong>professional responsibility</strong>: the validity of every conclusion drawn from the study rests on the quality of the random numbers, so they must be tested before the model is believed.</li>
</ol>
<p>The tests used are the frequency, chi-square, Kolmogorov–Smirnov, auto-correlation, gap, poker and run tests.</p>`}],
   answer:`<h4>Answer</h4>
<p>Random numbers must be tested because the generator is a <strong>deterministic formula</strong>, so any weakness in it produces a stream with a hidden pattern, and every such weakness corrupts the simulation:</p>
<ol>
<li>All sampling in a stochastic simulation is derived from uniform random numbers (x = a + (b − a)R, inverse transform, Box-Muller). If R is not uniform or not independent, <strong>every sampled variable is biased</strong>, so arrival patterns, service times and hence the whole output of the study are wrong.</li>
<li>A generator may have a <strong>much shorter period</strong> than the run length, so the simulation replays the same events and produces an artificially stable, over-optimistic result.</li>
<li>A generator may produce values that are <strong>correlated</strong> (the lattice structure of a poor LCM), which makes the observations in the run statistically dependent; the confidence intervals and replication analysis of Chapter 7 then become invalid.</li>
<li>Some methods <strong>degenerate</strong> to a constant (mid-square → 0), which silently stops the simulation from being stochastic at all.</li>
<li>The principle is <strong>garbage in, garbage out</strong>: no amount of careful model building or statistical analysis can recover from a bad random number stream, so testing is done before the model is trusted.</li>
</ol>
<p>The tests used are uniformity tests (frequency, chi-square, Kolmogorov–Smirnov) and independence tests (auto-correlation, run, gap, poker).</p>`},
  {year:"2011 C", marks:"3", repeats:1, q:"Explain the significance of chi square test", occ:[{year:"2011 F", marks:"5", q:"Short Note: Chi square test"}],
   variants:[{year:"2011 F", marks:"5", q:"Short Note: Chi square test", answer:`<h4>Answer</h4>
<p><strong>Chi-square test</strong> — a goodness-of-fit test used to decide whether the observed frequencies of a set of values differ significantly from the frequencies expected under a stated distribution. In random number testing the stated distribution is the uniform distribution on (0, 1).</p>
<h4>Formula</h4>
<div class='formula-box'>χ² = Σ (Oᵢ − Eᵢ)² / Eᵢ &nbsp;&nbsp;&nbsp; with degrees of freedom = k − 1</div>
<p>where Oᵢ = observed frequency in interval i, Eᵢ = N/k = expected frequency, N = number of random numbers, k = number of equal intervals.</p>
<h4>Steps</h4>
<ol>
<li>State H₀: the numbers are uniformly distributed. H₁: they are not.</li>
<li>Divide the range into k equal intervals (a common choice is [00–19], [20–39], [40–59], [60–79], [80–99], so k = 5).</li>
<li>Count the observed frequency Oᵢ in each interval and compute Eᵢ = N/k.</li>
<li>Compute χ² = Σ (Oᵢ − Eᵢ)²/Eᵢ.</li>
<li>Obtain the critical value χ²(α, k − 1) from the table for the chosen α.</li>
<li>If the calculated χ² is <strong>less than</strong> the table value, fail to reject H₀ — the numbers are accepted as uniformly distributed. If it is greater, reject H₀ — the numbers are not random.</li>
</ol>
<h4>Example</h4>
<p>For 50 numbers in 5 intervals with observed frequencies 11, 9, 13, 7, 10 (Eᵢ = 10):</p>
<p>χ² = 0.1 + 0.1 + 0.9 + 0.9 + 0 = <strong>2.00</strong>, and χ²(0.05, 4) = 9.488. Since 2.00 &lt; 9.488, the numbers pass the test.</p>`}],
   answer:`<h4>Answer</h4>
<p>The <strong>chi-square test</strong> is a goodness-of-fit test. In simulation it is used for two purposes:</p>
<ol>
<li>To test whether the numbers produced by a generator are <strong>uniformly distributed</strong> on (0, 1) — the uniformity half of the randomness requirement.</li>
<li>To test whether an <strong>input distribution fitted to data</strong> (exponential, Poisson, etc.) is a good fit, which is part of validating the model's data assumptions.</li>
</ol>
<p><strong>Formula:</strong></p>
<div class='formula-box'>χ² = Σ (Oᵢ − Eᵢ)² / Eᵢ</div>
<p>where Oᵢ is the observed frequency in interval i, Eᵢ = N/k the expected frequency, N the sample size and k the number of intervals.</p>
<p><strong>Steps:</strong> divide (0, 1) into k equal intervals → count the observed frequency in each → compute Eᵢ = N/k → compute χ² → compare with the table value χ²(α, k − 1). If the calculated χ² is less than the table value, the observed distribution does not differ significantly from the uniform, and the numbers are accepted as random.</p>
<p><strong>Significance:</strong> it converts a visual impression ("the values look evenly spread") into a quantified decision at a stated confidence level, and it does so for the whole distribution at once. Its limitation is that the result depends on the number of intervals chosen, and it needs a reasonably large sample (Eᵢ ≥ 5 in every interval) — which is why the Kolmogorov–Smirnov test is often used alongside it.</p>`},
  {year:"2011 F", marks:"5", repeats:1, q:"A sequence of 1000 three-digit numbers: 680 have three different digits, 289 contain exactly one pair of like digits, 31 contain three like digits. Are these numbers independent? (α=0.05)", occ:[{year:"2011 F", marks:"5", q:"Poker test: 1000 three-digit numbers, 680 all different, 289 one pair, 31 three alike. α=0.05."}],
   variants:[{year:"2011 F", marks:"5", q:"Poker test: 1000 three-digit numbers, 680 all different, 289 one pair, 31 three alike. α=0.05.", answer:`<h4>Answer</h4>
<p><strong>H₀:</strong> Numbers are random. <strong>H₁:</strong> Numbers are not random.</p>
<p><strong>Probabilities for 3-digit numbers:</strong></p>
<ul>
<li>P(all different) = 10×9×8/10³ = 720/1000 = 0.720</li>
<li>P(one pair) = 1 - 0.720 - 0.010 = 0.270</li>
<li>P(three of a kind) = 10/10³ = 0.010</li>
</ul>
<table>
<tr><th>Category</th><th>Oᵢ</th><th>Eᵢ = P×1000</th><th>(Oᵢ-Eᵢ)²/Eᵢ</th></tr>
<tr><td>All different</td><td>680</td><td>720</td><td>(680-720)²/720 = 1600/720 = 2.222</td></tr>
<tr><td>One pair</td><td>289</td><td>270</td><td>(289-270)²/270 = 361/270 = 1.337</td></tr>
<tr><td>Three of a kind</td><td>31</td><td>10</td><td>(31-10)²/10 = 441/10 = 44.100</td></tr>
</table>
<p><strong>χ² = 2.222 + 1.337 + 44.100 = 47.659</strong></p>
<p>χ²(0.05, 2) = 5.991</p>
<p>Since 47.659 > 5.991 → <strong>Reject H₀ → Numbers are NOT random</strong></p>
<p>The large contribution from "three of a kind" (31 observed vs 10 expected) causes the rejection.</p>`}],
   answer:`<h4>Answer</h4>
<p>This is the <strong>poker test</strong>, which tests independence by classifying three-digit numbers according to the pattern of their digits.</p>
<p><strong>Theoretical probabilities for three-digit numbers:</strong></p>
<ul>
<li>All three digits different: P = 10 × 9 × 8/10³ = 720/1000 = <strong>0.720</strong></li>
<li>Exactly one pair of like digits: P = 1 − 0.720 − 0.010 = <strong>0.270</strong></li>
<li>All three digits alike: P = 10/10³ = <strong>0.010</strong></li>
</ul>
<p><strong>Expected frequencies for 1000 numbers:</strong> 720, 270 and 10.</p>
<table>
<tr><th>Category</th><th>Observed Oᵢ</th><th>Expected Eᵢ</th><th>(Oᵢ − Eᵢ)²/Eᵢ</th></tr>
<tr><td>All different</td><td>680</td><td>720</td><td>(680 − 720)²/720 = 1600/720 = 2.222</td></tr>
<tr><td>Exactly one pair</td><td>289</td><td>270</td><td>(289 − 270)²/270 = 361/270 = 1.337</td></tr>
<tr><td>Three alike</td><td>31</td><td>10</td><td>(31 − 10)²/10 = 441/10 = 44.100</td></tr>
</table>
<p><strong>χ² = 2.222 + 1.337 + 44.100 = 47.659</strong></p>
<p>Degrees of freedom = k − 1 = 3 − 1 = 2, so at α = 0.05 the critical value is <strong>χ²(0.05, 2) = 5.991</strong>.</p>
<p><strong>Conclusion:</strong> since 47.659 &gt; 5.991, the null hypothesis of independence is <strong>rejected</strong>. The numbers are <strong>not independent</strong>. The rejection is caused almost entirely by the last category — 31 numbers with three like digits were observed where only 10 were expected — a strong sign that the generator repeats digits far too often. The generator must be replaced (or its parameters corrected) before it is used in a simulation.</p>`},
  {year:"2010 C", marks:"10", repeats:1, q:"Write down the steps for the Kolmogorov–Smirnov test.",
   answer:`<h4>Answer</h4>
<p>The K–S test compares the empirical (sample) cumulative distribution with the theoretical cumulative distribution of the hypothesised distribution.</p>
<h4>Steps</h4>
<ol>
<li><strong>State the hypotheses.</strong> H₀: the numbers follow the theoretical distribution F(x) (for random numbers on [0,1), F(x) = x). H₁: they do not.</li>
<li><strong>Sort the sample</strong> in ascending order: R₁ ≤ R₂ ≤ … ≤ R<sub>N</sub>.</li>
<li><strong>Compute the empirical CDF</strong> at each point: F<sub>n</sub>(R<sub>i</sub>) = i/N, and note that just before R<sub>i</sub> it is (i − 1)/N.</li>
<li><strong>Compute the theoretical CDF</strong> F(R<sub>i</sub>) = R<sub>i</sub> for each i.</li>
<li><strong>Compute both deviations</strong> at every i and take the maximum absolute value:<br>
D = max over i of { |i/N − R<sub>i</sub>| , |R<sub>i</sub> − (i − 1)/N| }.</li>
<li><strong>Obtain the critical value</strong> D<sub>critical</sub> = D<sub>α</sub>/√N (D<sub>0.05</sub> = 1.36, D<sub>0.01</sub> = 1.63 for large N; use the exact table when N &lt; 35).</li>
<li><strong>Decide.</strong> If D ≤ D<sub>critical</sub>, fail to reject H₀ — the numbers are uniformly distributed. If D &gt; D<sub>critical</sub>, reject H₀ — the generator is not producing the required distribution.</li>
</ol>
<h4>Interpretation</h4>
<p>D is simply the largest vertical distance between the two cumulative curves, so the test is sensitive to the entire shape of the distribution rather than to a few intervals. It requires no grouping, works for small samples, and can test any hypothesised distribution — but it is only valid when the parameters of F(x) are the true theoretical ones and not estimated from the sample.</p>`},
  {year:"2010 C", marks:"3", repeats:1, q:"How pseudo random numbers differ from random numbers",
   answer:`<h4>Answer</h4>
<table>
<tr><th>Aspect</th><th>Truly random numbers</th><th>Pseudo-random numbers</th></tr>
<tr><td><strong>Source</strong></td><td>A physical process — radioactive decay, thermal noise, electronic noise</td><td>A deterministic mathematical formula (LCM, mid-square) seeded with a starting value</td></tr>
<tr><td><strong>Reproducibility</strong></td><td>Cannot be reproduced; the sequence is lost once generated</td><td>Fully reproducible from the seed</td></tr>
<tr><td><strong>Period</strong></td><td>No period (in principle), but the source may drift</td><td>Definite period; usually very long but finite</td></tr>
<tr><td><strong>Uniformity</strong></td><td>Is uniform only if the physical source is well built and unbiased</td><td>Uniform inside the period if the parameters satisfy the conditions</td></tr>
<tr><td><strong>Speed / cost</strong></td><td>Slow and expensive; needs special hardware</td><td>Very fast and cheap; pure arithmetic on the host machine</td></tr>
<tr><td><strong>Predictability</strong></td><td>Not predictable</td><td>Predictable if the algorithm and seed are known</td></tr>
<tr><td><strong>Use in simulation</strong></td><td>Rarely used (only to seed or to verify)</td><td>The standard input to every discrete-event simulation and Monte Carlo study</td></tr>
</table>
<p><strong>Key point:</strong> the difference is the <em>origin</em>, not the appearance. A good pseudo-random sequence is indistinguishable from a truly random one by every practical test, and it is preferred in simulation because it can be reproduced exactly.</p>`},
  {year:"2010 F", marks:"3", repeats:1, q:"When generating pseudo-random numbers, certain problems or errors can occur. What are they?", occ:[{year:"2010 F", marks:"3", q:"When generating pseudo-random numbers, certain problems or errors can occur. What are they?"}],
   answer:`<h4>Answer</h4>
<p>Several characteristic faults can arise when pseudo-random numbers are generated:</p>
<ol>
<li><strong>Short period / cycling:</strong> the sequence repeats much sooner than required. If the period is shorter than the number of values the simulation needs, the same history is replayed and the results are biased. Example: LCM with X₀=27, a=17, c=43, m=100 has period only 4.</li>
<li><strong>Degeneracy (falling to a constant):</strong> the mid-square method reaches 0000 and stays at 0 for ever. The multiplicative LCM with a=13, m=26 collapses to 0 from any seed, because a and m are not coprime.</li>
<li><strong>Non-uniform distribution:</strong> the generated values cluster instead of filling (0, 1) evenly, so the empirical distribution differs from the uniform distribution the model assumes.</li>
<li><strong>Correlation between successive values (lattice structure):</strong> LCM output lies on a small number of hyperplanes in k dimensions; a poor choice of a, c and m makes this visible as structure in scatter plots.</li>
<li><strong>Poor low-order bits:</strong> in a straightforward LCM the least significant digits are much less random than the high-order digits, so the generator must not be used by taking only those digits.</li>
<li><strong>Bad seed selection:</strong> seeds such as 0 (for a multiplicative generator) or values outside the period produce a trivial or degraded sequence.</li>
<li><strong>Non-random dependence on the modulus:</strong> choosing m as a power of two makes the period and the pattern of the low-order bits weak; m should be a large prime or a large power of a prime with a ≡ 1 mod 4.</li>
<li><strong>Implementation errors:</strong> integer overflow and precision loss when the arithmetic is done in floating point produce incorrect, repeated or biased values.</li>
</ol>
<p>These faults are why no generator may be used in a study without first passing the battery of statistical tests described in sections 6.7–6.13.</p>`},
  {year:"2010 C", marks:"3+4", repeats:1, q:"Using multiplicative congruential method, find the period and generate for a=17, m=64, X₀=3",
   answer:`<h4>Answer</h4>
<p>Multiplicative congruential generator: Xₙ₊₁ = (a Xₙ) mod m = (17 Xₙ) mod 64, with X₀ = 3.</p>
<table>
<tr><th>n</th><th>Xₙ</th><th>17 Xₙ</th><th>Xₙ₊₁ = result mod 64</th><th>Rₙ₊₁ = Xₙ₊₁/64</th></tr>
<tr><td>0</td><td>3</td><td>51</td><td><strong>51</strong></td><td>0.7969</td></tr>
<tr><td>1</td><td>51</td><td>867</td><td>867 − 832 = <strong>35</strong></td><td>0.5469</td></tr>
<tr><td>2</td><td>35</td><td>595</td><td>595 − 576 = <strong>19</strong></td><td>0.2969</td></tr>
<tr><td>3</td><td>19</td><td>323</td><td>323 − 320 = <strong>3</strong></td><td>0.0469</td></tr>
</table>
<p><strong>Generated numbers:</strong> 51, 35, 19, 3 — normalized <strong>0.7969, 0.5469, 0.2969, 0.0469</strong>.</p>
<p>The fourth value returns to the seed 3, so the <strong>period is 4</strong>. The period is short because m = 64 is a power of two and the seed 3 is odd and coprime to m, so the cycle is limited to the small set of values reachable from 3. This is the practical objection to multiplicative generators with a power-of-two modulus: period m/4 at best for this kind of parameter set, rather than the maximum m − 1.</p>`},
  {year:"2010 F", marks:"7", repeats:1, q:"Use multiplicative congruential method to generate four three-digit random numbers. x₀=117, a=43, m=1000", occ:[{year:"2010 F", marks:"", q:"Use multiplicative congruential method to generate a sequence of four three-digit random numbers. Take :xo= 117, a=43 and m=l000. ~ ,~"}],
   answer:`<h4>Answer</h4>
<p>Multiplicative congruential generator: Xₙ₊₁ = (a Xₙ) mod m = (43 Xₙ) mod 1000, with x₀ = 117. Since m = 1000, every generated value is written as a <strong>three-digit</strong> number (leading zeros kept).</p>
<table>
<tr><th>n</th><th>Xₙ</th><th>43 × Xₙ</th><th>Xₙ₊₁ = result mod 1000</th><th>Three-digit form</th><th>Rₙ₊₁ = Xₙ₊₁/1000</th></tr>
<tr><td>0</td><td>117</td><td>43 × 117 = 5031</td><td>5031 − 5000 = <strong>31</strong></td><td>031</td><td>0.031</td></tr>
<tr><td>1</td><td>31</td><td>43 × 31 = 1333</td><td>1333 − 1000 = <strong>333</strong></td><td>333</td><td>0.333</td></tr>
<tr><td>2</td><td>333</td><td>43 × 333 = 14319</td><td>14319 − 14000 = <strong>319</strong></td><td>319</td><td>0.319</td></tr>
<tr><td>3</td><td>319</td><td>43 × 319 = 13717</td><td>13717 − 13000 = <strong>717</strong></td><td>717</td><td>0.717</td></tr>
</table>
<p><strong>Four three-digit random numbers: 031, 333, 319, 717</strong>, i.e. the uniform values <strong>0.031, 0.333, 0.319, 0.717</strong>.</p>
<p>Note that the seed 117 itself is not part of the output — the generator produces the values that follow it. Also note the leading zero in 031: discarding it would destroy the uniformity of the low-order digits.</p>`},
  {year:"2010 C", marks:"10", repeats:1, q:"Test auto-correlation of 2nd, 9th, 16th, … numbers. (α=0.05). [40 numbers given]",
   answer:`<h4>Answer</h4>
<p>Taking the 2nd, 9th, 16th … values means the lag is l = 7. From a sequence of 40 numbers the series is R₂, R₉, R₁₆, R₂₃, R₃₀, R₃₇, giving the M = 5 pairs (2,9), (9,16), (16,23), (23,30), (30,37).</p>
<h4>Formulas and constants</h4>
<div class='formula-box'>ρ̂ = (1/M) Σ Rᵢ Rᵢ₊ₗ − 0.25 &nbsp;&nbsp;&nbsp; σ<sub>ρ̂</sub> = √(13M + 7)/(12(M + 1)) &nbsp;&nbsp;&nbsp; Z₀ = ρ̂/σ<sub>ρ̂</sub></div>
<p>With M = 5: σ<sub>ρ̂</sub> = √(13×5 + 7)/(12×6) = √72/72 = <strong>0.1178</strong></p>
<p>At α = 0.05 the two-tailed critical value is Z₀.₀₂₅ = <strong>1.96</strong>.</p>
<h4>Procedure</h4>
<ol>
<li>Write down the five selected values in order.</li>
<li>Multiply each value by the next one in the series (the value one lag later) and add the five products: S = Σ Rᵢ Rᵢ₊₇.</li>
<li>ρ̂ = S/M − 0.25.</li>
<li>Z₀ = ρ̂/0.1178.</li>
<li>Compare with ±1.96.</li>
</ol>
<h4>Interpretation of the possible outcomes</h4>
<table>
<tr><th>Computed Z₀</th><th>Conclusion</th></tr>
<tr><td>|Z₀| ≤ 1.96</td><td>Fail to reject H₀ — the numbers are independent, no auto-correlation at lag 7.</td></tr>
<tr><td>Z₀ &gt; 1.96</td><td>Reject H₀ — the values a lag apart tend to rise and fall together (positive auto-correlation).</td></tr>
<tr><td>Z₀ &lt; −1.96</td><td>Reject H₀ — the values alternate (negative auto-correlation).</td></tr>
</table>
<p><strong>Numerical meaning of ρ̂:</strong> ρ̂ measures the correlation between the value at position i and the value at position i + 7. It is compared against the theoretical value 0.25 (the expected product of two independent uniform values) rather than against 0, which is why 0.25 is subtracted in the formula. A value of ρ̂ close to zero after this correction means no correlation; a large positive ρ̂ means the generator carries a hidden trend across the sequence, which would invalidate the independence assumption of every replication in the study.</p>
<p>For a 10-mark answer, state the formulas, show the five products in a table, compute ρ̂ and σ<sub>ρ̂</sub>, obtain Z₀, and finish with the comparison against 1.96 and the written conclusion.</p>`}
]
};

;
/* ch7.js */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS[7] = {
learn: `
<h2>7.1 Estimation Methods</h2>
<p>Simulation outputs are <strong>random variables</strong> because inputs contain randomness. The <strong>output</strong> is the set of results the model produces; analysing it is what turns those results into something the analyst and the decision maker can act on. Therefore, statistical analysis is essential to draw valid conclusions.</p>
<div class="concept-box important">
<h4>Why we analyze simulation output</h4>
<ol>
<li><strong>Validation &amp; verification</strong> of the simulation model</li>
<li><strong>Understanding system behaviour</strong> — what the system really does under the modelled conditions</li>
<li><strong>Evaluating design alternatives</strong> — comparing candidate configurations on the same measure</li>
<li><strong>Predicting the behaviour</strong> of the real system</li>
<li><strong>Making an informed decision</strong> — a result is only usable once its uncertainty is known</li>
</ol>
<p>So analysis is <em>estimation</em>: when the variables of interest fluctuate over simulated time (stochastic dynamics), a single number means nothing until the uncertainty attached to it is stated too.</p>
</div>

<h3>Types of Simulations</h3>
<table class="comparison-table">
<tr><th>Terminating Simulation</th><th>Non-Terminating (Steady-State) Simulation</th></tr>
<tr><td>Has a natural ending point</td><td>No natural ending point</td></tr>
<tr><td>Example: Bank closes at 5 PM</td><td>Example: 24/7 emergency room</td></tr>
<tr><td>Analyze each run independently</td><td>Need to handle initial bias</td></tr>
</table>

<h3>Point Estimation</h3>
<p>A single value estimate of a parameter:</p>
<div class="formula-box">X̄ = (1/n) × ΣXᵢ (Sample Mean)</div>
<p>The sample mean X̄ is the point estimate of the population mean μ.</p>

<h3>Interval Estimation (Confidence Intervals)</h3>
<p>A range of values likely to contain the true parameter:</p>
<div class="formula-box">X̄ ± t<sub>α/2, n−1</sub> × S/√n</div>
<p>where S = sample standard deviation, n = number of observations, t = t-distribution critical value</p>

<div class="worked">
<div class="worked-head"><span>Confidence interval for the mean waiting time</span><span class="meta">5 replications · 95% · t = 2.776</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p36">n2 p36</button></p>
<div class="worked-givens">
<div><span>Observations</span><b>4.2, 3.8, 5.1, 4.5, 3.9 min</b></div>
<div><span>n</span><b>5</b></div>
<div><span>Degrees of freedom</span><b>n − 1 = 4</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">X̄ = (4.2 + 3.8 + 5.1 + 4.5 + 3.9) / 5 = 21.5 / 5 = 4.30 min</span></li>
<li><span class="worked-calc">S² = [(4.2−4.3)² + (3.8−4.3)² + (5.1−4.3)² + (4.5−4.3)² + (3.9−4.3)²] / (5−1)
  = [0.01 + 0.25 + 0.64 + 0.04 + 0.16] / 4 = 1.10 / 4 = 0.275</span><span class="worked-note">Divide by n − 1 = 4, not by n = 5: a sample variance uses the degrees of freedom.</span></li>
<li><span class="worked-calc">S = √0.275 = 0.5244</span></li>
<li><span class="worked-calc">95% CI = X̄ ± t × S/√n = 4.30 ± 2.776 × 0.5244/√5
       = 4.30 ± 2.776 × 0.2345 = 4.30 ± 0.651</span></li>
</ol>
<div class="worked-result"><span>95% CI</span><b>(3.65, 4.95) minutes</b></div>
</div>
<div class="concept-box important">
<h4>Common mistake</h4>
<p>An earlier draft of this example divided the squared deviations by n and came out with S = 0.508 and the interval (3.67, 4.93). Both numbers were wrong. The variance always divides by <strong>n − 1</strong>, and the standard error is <strong>S/√n</strong> — not S alone.</p>
</div>

<h2>7.2 Simulation Run Statistics</h2>
<p>Measures collected during simulation runs:</p>
<ul>
<li><strong>Mean:</strong> Average of the output measure</li>
<li><strong>Variance:</strong> Spread of results around the mean</li>
<li><strong>Minimum & Maximum:</strong> Range of observed values</li>
<li><strong>Utilization:</strong> Fraction of time a resource is busy</li>
<li><strong>Throughput:</strong> Number of entities processed per unit time</li>
</ul>

<h3>Types of Statistics</h3>
<table class="comparison-table">
<tr><th>Time-Averaged Statistics</th><th>Observation-Based Statistics</th></tr>
<tr><td>Averaged over simulated time</td><td>Based on individual observations</td></tr>
<tr><td>Example: Average queue length over 8 hours</td><td>Example: Average waiting time per customer</td></tr>
<tr><td>Weighted by time duration</td><td>Simple average of observations</td></tr>
</table>

<h3>Batch Means Method</h3>
<p>For long single runs: divide the run into <strong>batches</strong> of equal length. Treat each batch mean as an independent observation. Use batch means to calculate confidence intervals.</p>

<h2>7.3 Replication of Runs</h2>
<div class="concept-box important">
<h4>Most Frequently Asked Topic (~10 times in past exams!)</h4>
<p>Replication of runs is the MOST important topic in this chapter.</p>
</div>

<p><strong>Replication</strong> means running the simulation <strong>multiple times</strong> with <strong>different random number seeds</strong>. Each run is called a <em>replication</em> and is statistically independent.</p>

<figure class="figure-wrap">

<svg class="figure wide" viewBox="0 0 700 362" role="img" aria-label="Ten confidence intervals for an increasing number of replications, all centred on the same point estimate. The interval is widest at one replication and narrows as the number of replications rises, following a one over root n curve, so most of the gain is made in the first few replications.">

<text class="fig-t sm start" x="20" y="26">Each replication tightens the interval — but only as 1/√n</text>

<path class="fig-axis" d="M70,270 H660"/>
<path class="fig-axis" d="M70,270 V50"/>
<path class="fig-grid" d="M70,150 H660"/>
<text class="fig-t sm start" x="78" y="144">Ȳ — the point estimate, the same in every case</text>

<path class="fig-edge pri thin" d="M70,60 V240 M64,60 H76 M64,240 H76"/>
<path class="fig-edge pri thin" d="M135.5,86.4 V213.6 M129.5,86.4 H141.5 M129.5,213.6 H141.5"/>
<path class="fig-edge pri thin" d="M201,98 V202 M195,98 H207 M195,202 H207"/>
<path class="fig-edge pri thin" d="M266.5,105 V195 M260.5,105 H272.5 M260.5,195 H272.5"/>
<path class="fig-edge pri thin" d="M332,109.8 V190.2 M326,109.8 H338 M326,190.2 H338"/>
<path class="fig-edge pri thin" d="M397.5,113.3 V186.7 M391.5,113.3 H403.5 M391.5,186.7 H403.5"/>
<path class="fig-edge pri thin" d="M463,115.9 V184.1 M457,115.9 H469 M457,184.1 H469"/>
<path class="fig-edge pri thin" d="M528.5,118.2 V181.8 M522.5,118.2 H534.5 M522.5,181.8 H534.5"/>
<path class="fig-edge pri thin" d="M594,120 V180 M588,120 H600 M588,180 H600"/>
<path class="fig-edge pri thin" d="M659.5,121.5 V178.5 M653.5,121.5 H665.5 M653.5,178.5 H665.5"/>

<path class="fig-curve" d="M70,60 L135.5,86.4 L201,98 L266.5,105 L332,109.8 L397.5,113.3 L463,115.9 L528.5,118.2 L594,120 L659.5,121.5"/>
<path class="fig-curve" d="M70,240 L135.5,213.6 L201,202 L266.5,195 L332,190.2 L397.5,186.7 L463,184.1 L528.5,181.8 L594,180 L659.5,178.5"/>
<text class="fig-t pri start" x="420" y="96">± t · s/√n</text>

<path class="fig-edge thin" d="M70,270 V262 M135.5,270 V262 M201,270 V262 M266.5,270 V262 M332,270 V262 M397.5,270 V262 M463,270 V262 M528.5,270 V262 M594,270 V262 M659.5,270 V262"/>
<text class="fig-t sm" x="70" y="286">1</text>
<text class="fig-t sm" x="135.5" y="286">2</text>
<text class="fig-t sm" x="201" y="286">3</text>
<text class="fig-t sm" x="266.5" y="286">4</text>
<text class="fig-t sm" x="332" y="286">5</text>
<text class="fig-t sm" x="397.5" y="286">6</text>
<text class="fig-t sm" x="463" y="286">7</text>
<text class="fig-t sm" x="528.5" y="286">8</text>
<text class="fig-t sm" x="594" y="286">9</text>
<text class="fig-t sm" x="659.5" y="286">10</text>
<text class="fig-t sm" x="365" y="306">number of replications n</text>

<text class="fig-t sm start" x="20" y="332">Most of the gain is spent early: doubling n removes only about 30% of the width. To halve it you need n ≈ (t · s / ε)²,</text>
<text class="fig-t sm start" x="20" y="346">so a target half-width ε costs four times the runs of a target 2ε.</text>

</svg>

<figcaption>Fig 7.1 — Why replication is necessary, drawn as intervals rather than as a list. The point estimate never moves (the dashed line); only the width changes, and it changes as 1/√n. Read off the picture why a single run is not evidence: with n = 1 the interval is wider than any of the differences people usually want to detect.</figcaption>

</figure>

<h3>Why Replication is Necessary</h3>
<ol>
<li><strong>Get independent observations:</strong> Each replication provides an independent data point</li>
<li><strong>Estimate variability:</strong> Multiple runs show how much results vary</li>
<li><strong>Calculate confidence intervals:</strong> Need multiple observations for statistical inference</li>
<li><strong>Reduce sampling error:</strong> More replications → more accurate estimates</li>
<li><strong>A single run may give misleading results</strong> due to random variation</li>
</ol>

<h3>Mathematical Modeling</h3>
<p>Let Y₁, Y₂, ..., Yₙ be outputs of n <strong>independent replications</strong>. These are <strong>IID</strong> (Independent and Identically Distributed) random variables.</p>

<div class="formula-box">
Point Estimate: Ȳ = (1/n) × ΣYᵢ<br><br>
Variance Estimate: S² = (1/(n-1)) × Σ(Yᵢ - Ȳ)²<br><br>
Confidence Interval: Ȳ ± t<sub>α/2, n−1</sub> × S/√n
</div>

<div class="worked">
<div class="worked-head"><span>Replication of runs — point estimate and confidence interval</span><span class="meta">n = 5 · 95% · t = 2.776</span></div>

<p class="page-src">Source page: <button class="page-chip" type="button" data-page="n2p36">n2 p36</button></p>
<div class="worked-givens">
<div><span>Average wait Yᵢ</span><b>12.5, 14.2, 11.8, 13.6, 12.9 min</b></div>
<div><span>Replications</span><b>n = 5</b></div>
<div><span>Degrees of freedom</span><b>n − 1 = 4</b></div>
</div>
<ol class="worked-steps">
<li><span class="worked-calc">Ȳ = (12.5 + 14.2 + 11.8 + 13.6 + 12.9) / 5 = 65.0 / 5 = 13.0 min</span><span class="worked-note">This is the point estimate of the true mean — one number from five independent runs.</span></li>
<li><span class="worked-calc">S² = [0.25 + 1.44 + 1.44 + 0.36 + 0.01] / 4 = 3.50 / 4 = 0.875</span><span class="worked-note">Squaring each (Yᵢ − 13.0): −0.5, +1.2, −1.2, +0.6, −0.1.</span></li>
<li><span class="worked-calc">S = √0.875 = 0.9354 min</span></li>
<li><span class="worked-calc">95% CI = Ȳ ± t × S/√n = 13.0 ± 2.776 × 0.9354/2.2361
       = 13.0 ± 2.776 × 0.4183 = 13.0 ± 1.161</span><span class="worked-note">If this interval is too wide to decide anything, the answer is more replications — the width shrinks as 1/√n.</span></li>
</ol>
<div class="worked-result"><span>Ȳ = 13.0 min</span><b>95% CI (11.84, 14.16) minutes</b></div>
</div>

<h2>7.4 Elimination of Initial Bias</h2>
<p>At the start of simulation, the system is typically in an <strong>unrealistic state</strong> (empty and idle). These initial observations are <strong>biased</strong> and don't represent steady-state behavior.</p>

<h3>The Warm-Up Problem</h3>
<p>When a simulation starts from an empty state (e.g., bank with no customers at t=0), the initial period produces observations that are not representative of normal operation. This is called <strong>initial transient</strong> or <strong>initialization bias</strong>.</p>

<h3>Methods to Handle Initial Bias</h3>
<ol>
<li><strong>Long Run Approach:</strong> Run the simulation long enough that initial bias becomes negligible compared to the total run length.</li>
<li><strong>Truncation (Deletion):</strong> Delete initial observations. Use <strong>Welch's method</strong> to determine the truncation point:
  <ul>
  <li>Run multiple replications</li>
  <li>Calculate moving averages across replications</li>
  <li>Plot the moving average — the deletion point d is where it appears to converge to steady state</li>
  </ul>
</li>
<li><strong>Moving Average Approach:</strong> Use moving averages to identify when steady state begins. The point where the moving average stabilizes is the warm-up period.</li>
<li><strong>Start in Busy State:</strong> Initialize the simulation in a state that represents typical operation (e.g., some customers already in queue) rather than empty.</li>
</ol>

<div class="concept-box tip">
<h4>Welch's Method</h4>
<p>Make n replications, each of length m. Calculate the ensemble average Ȳ(t) at each time t. Apply moving average of window w. Plot Ȳ_w(t) and choose deletion point d where it appears to converge.</p>
</div>
`,

quiz: [
  {q:"Why must simulation output be analyzed statistically?", options:["Because computers make errors","Because outputs are random variables","Because managers demand it","Because it's standard procedure"], answer:1, explanation:"Simulation outputs are random variables (due to random inputs), so statistical analysis is needed to draw valid, reliable conclusions."},
  {q:"Replication of runs means:", options:["Running the simulation once with many customers","Running the simulation multiple times with different random seeds","Copying the simulation code","Running two different models"], answer:1, explanation:"Replication means running the simulation multiple times with different random number seeds. Each run is independent."},
  {q:"The point estimate formula is:", options:["Ȳ = max(Yᵢ)","Ȳ = (1/n) × ΣYᵢ","Ȳ = Σ(Yᵢ)²","Ȳ = Y₁ × Y₂"], answer:1, explanation:"The point estimate (sample mean) is Ȳ = (1/n) × ΣYᵢ, averaging the outputs of n independent replications."},
  {q:"The confidence interval formula is:", options:["Ȳ ± S","Ȳ ± t × S/√n","Ȳ × t/n","S ± Ȳ/n"], answer:1, explanation:"CI = Ȳ ± t<sub>α/2, n−1</sub> × S/√n, where S is sample standard deviation and n is number of replications."},
  {q:"Initial bias in simulation occurs because:", options:["Random numbers are bad","System starts in an unrealistic empty state","The model is wrong","Computer clock is inaccurate"], answer:1, explanation:"Initial bias occurs because the simulation typically starts from an empty/idle state, which doesn't represent normal steady-state operation."},
  {q:"Which method deletes initial observations to remove bias?", options:["Replication","Truncation/Deletion","Batch means","Long run"], answer:1, explanation:"Truncation (deletion) removes initial biased observations. Welch's method helps determine how many observations to delete."},
  {q:"Welch's method is used to:", options:["Generate random numbers","Determine the warm-up deletion point","Calculate service rates","Build simulation models"], answer:1, explanation:"Welch's method uses moving averages across replications to determine when steady state begins (the deletion point d)."},
  {q:"In a terminating simulation:", options:["There is no natural ending point","The simulation has a natural ending point","Bias cannot occur","Only one run is needed"], answer:1, explanation:"A terminating simulation has a natural ending point (e.g., bank closing at 5 PM). Each run is analyzed independently."},
  {q:"The batch means method divides:", options:["Random numbers into groups","A long single run into equal batches","Multiple runs into categories","The model into components"], answer:1, explanation:"Batch means divides a long single run into batches of equal length, treating each batch mean as an independent observation."},
  {q:"More replications lead to:", options:["More bias","Less accurate estimates","More accurate estimates with narrower confidence intervals","Slower computation only"], answer:2, explanation:"More replications provide more data points, reducing sampling error and producing narrower (more precise) confidence intervals."}
],

past: [
  {year:"2015 F", marks:"5", repeats:8, q:"What is initial bias in simulation output? Mention the idea of elimination of initial bias.", occ:[{year:"2015 F", marks:"3+2", q:"What is initial bias in simulation output? Mention the idea of elimination of initial bias"}, {year:"2019 F", marks:"10", q:"Explain elimination of internal bias in the analysis of simulation output"}, {year:"2011 C", marks:"", q:"Elimination of internal bias ·"}, {year:"2014 F", marks:"5", q:"Short Note: Elimination of internal bias"}, {year:"2012 C", marks:"", q:"E~lain replication of runs and elimination of initial bias in th~) simulation output analysis. 5+5 . '"}, {year:"2012 C", marks:"5", q:"Explain elimination of initial bias in the simulation output analysis"}, {year:"2010 C", marks:"", q:"Why the output of Simulation has to be analyzed? How would you eliminate internal bias in the analysis of Simulation output? 1O"}, {year:"2010 C", marks:"10", q:"How would you eliminate internal bias in the analysis of Simulation output?"}],
   variants:[{year:"2010 C", marks:"10", q:"How would you eliminate internal bias in the analysis of Simulation output?", answer:`<h4>Answer</h4>
<p><strong>Problem:</strong> Simulation starts from an unrealistic empty state. Initial observations are biased (not representing steady state).</p>
<h4>Method 1: Long Run Approach</h4>
<p>Run simulation for a very long time. The proportion of biased data becomes negligible. Simple but wasteful — most of the long run may be unnecessary.</p>
<h4>Method 2: Truncation/Deletion (Recommended)</h4>
<p>Delete the first d observations. To find d, use <strong>Welch's Method:</strong></p>
<ol>
<li>Make n replications, each of length m</li>
<li>Calculate ensemble average Ȳ(t) = (1/n)Σᵢ Yᵢ(t) at each time t</li>
<li>Apply moving average of window w: Ȳ_w(t) = (1/(2w+1)) × Σ<sub>s=−w</sub><sup>w</sup> Ȳ(t+s)</li>
<li>Plot Ȳ_w(t) and choose d where the plot converges/stabilizes</li>
<li>Delete observations before time d from each replication</li>
</ol>
<h4>Method 3: Start in Busy State</h4>
<p>Initialize system state to represent typical operation (e.g., start with average number of customers already in queue). Reduces warm-up time but requires knowledge of typical state.</p>
<h4>Method 4: Moving Average Approach</h4>
<p>Calculate running averages and identify the point where they stabilize. All data before this point is discarded.</p>`}],
   answer:`<h4>Answer</h4>
<p><strong>Initial bias (the initial transient / warm-up period).</strong> A simulation normally starts from an artificial state — a bank with no customers at time 0, a workshop with no jobs. The system has not yet reached its normal (steady-state) operation, so the early observations are unrepresentative: the first customers wait zero time and the servers are under-utilised. Averaging those biased observations into the result drags every estimate downwards.</p>
<p><strong>Example:</strong> a bank simulation that starts empty will report a mean waiting time of about two minutes, whereas the real branch, which is never empty during business hours, runs at about eight minutes.</p>
<h4>How the initial bias is eliminated</h4>
<ol>
<li><strong>Long-run approach.</strong> Run the simulation for so long that the warm-up period becomes a negligible fraction of the total. Simple, but wasteful — most of the extra computing time buys nothing but dilution.</li>
<li><strong>Truncation (deletion) — the standard method.</strong> Delete the first d observations and use only the remainder. The question is how to choose d, and the usual answer is <strong>Welch's procedure</strong>:
  <ol>
  <li>Make n independent replications, each of length m.</li>
  <li>Compute the ensemble average at each time t: &#256;(t) = (1/n) &#931;&#7522; Y&#7522;(t).</li>
  <li>Smooth it with a moving average of window w: &#256;_w(t) = (1/(2w+1)) &#931;_{s=&#8722;w}^{w} &#256;(t+s).</li>
  <li>Plot &#256;_w(t) and pick d as the time at which the plot flattens out.</li>
  <li>Discard all observations before d in every replication.</li>
  </ol></li>
<li><strong>Moving-average approach.</strong> Without replications, plot running averages of the single run and discard everything before the point where they stabilise.</li>
<li><strong>Initialise in a typical (busy) state.</strong> Start the model with the number of customers, machines or jobs that the real system usually has. It shortens the warm-up considerably, but it needs prior knowledge of the typical state — and a wrong initial state simply replaces one bias with another.</li>
</ol>
<p><strong>What to say in the exam:</strong> the bias is a property of the <em>starting condition</em>, not of the model, so it is cured by either removing the warm-up observations or starting from a realistic state — and whichever is chosen, the choice must be reported with the results.</p>`},
  {year:"2015 F", marks:"5", repeats:6, q:"Explain the mathematical modeling of replication of runs.", occ:[{year:"2015 F", marks:"5", q:"Explain the mathematical modeling of replication of runs"}, {year:"2025 M", marks:"4", q:"Why is replication of runs necessary in output analysis?"}, {year:"2019 F", marks:"10", q:"Explain the process of replication of runs in analysis of simulation output"}, {year:"2012 C", marks:"", q:"Estimation method in simulation output ~alysis_ I'"}, {year:"2012 C", marks:"5", q:"Explain replication of runs in the simulation output analysis"}, {year:"2011 C", marks:"2", q:"Why do we need replication of run in simulation?"}],
   variants:[{year:"2025 M", marks:"4", q:"Why is replication of runs necessary in output analysis?", answer:`<h4>Answer</h4>
<p>Replication of runs is necessary because:</p>
<ol>
<li><strong>Outputs are random variables:</strong> Since simulation uses random inputs, a single run gives only one sample — which may be misleading</li>
<li><strong>Statistical independence:</strong> Each replication (with different seed) provides an independent observation needed for valid statistical inference</li>
<li><strong>Confidence intervals:</strong> Multiple replications allow calculation of confidence intervals: Ȳ ± t<sub>α/2, n−1</sub> × S/√n</li>
<li><strong>Variability estimation:</strong> Multiple runs reveal how much results vary, giving insight into the reliability of conclusions</li>
<li><strong>Reducing sampling error:</strong> More replications → more accurate estimates (error decreases as 1/√n)</li>
</ol>`}],
   answer:`<h4>Answer</h4>
<p>Let Y₁, Y₂, ..., Yₙ be outputs of <strong>n independent replications</strong> of a simulation. Each Yᵢ is obtained by running the simulation with a different random number seed.</p>
<p>These Y₁, Y₂, ..., Yₙ are <strong>IID</strong> (Independent and Identically Distributed) random variables.</p>
<p><strong>Point Estimate (Sample Mean):</strong></p>
<div class="formula-box">Ȳ = (1/n) × Σᵢ₌₁ⁿ Yᵢ</div>
<p><strong>Variance Estimate:</strong></p>
<div class="formula-box">S² = (1/(n-1)) × Σᵢ₌₁ⁿ (Yᵢ - Ȳ)²</div>
<p><strong>Confidence Interval:</strong></p>
<div class="formula-box">Ȳ ± t<sub>α/2, n−1</sub> × S/√n</div>
<p>As n increases, S/√n decreases, giving narrower (more precise) confidence intervals. The choice of n depends on the desired precision and available computing resources.</p>`},
  {year:"2019 F", marks:"10", repeats:5, q:"'Simulation output has to be analyzed.' Justify the statement. Explain replication of runs and elimination of initial bias.", occ:[{year:"2019 F", marks:"10", q:"\"Simulation output has to .be analyzed\", Justify the statement. Explain the process of replication of runs and elimination of ) internal bias in the analysis of simulation output"}, {year:"2010 F", marks:"4+6", q:"Why the output of simulation has to - be analyzed? Explain Replication of Runs method to any simulation output"}, {year:"2014 F", marks:"10", q:"Why the output of simulation has to be analyzed? Explain Replication of Runs method."}, {year:"2011 F", marks:"", q:"Explain why simulation output is analyzed. Brief, why · Replication ' ·of ·_ Runs is .performed during . the .analysis of simulation output? .. . . ·- ·. . . 5+!? )"}, {year:"2011 F", marks:"5+5", q:"Explain why simulation output is analyzed. Why Replication of Runs is performed during analysis?"}],
   variants:[{year:"2014 F", marks:"10", q:"Why the output of simulation has to be analyzed? Explain Replication of Runs method.", answer:`<h4>Answer</h4>
<h4>Why Analysis is Needed</h4>
<ol>
<li>Simulation outputs are <strong>random variables</strong> — not deterministic</li>
<li>A single run gives only one sample point from a probability distribution</li>
<li>Statistical analysis determines <strong>accuracy and reliability</strong> of results</li>
<li>Helps calculate <strong>confidence intervals</strong> for decision making</li>
<li>Without analysis, results may be <strong>misleading</strong> due to random variation</li>
</ol>
<h4>Replication of Runs Method</h4>
<p><strong>Method:</strong> Run the simulation n times, each with a <strong>different random number seed</strong>.</p>
<p><strong>Process:</strong></p>
<ol>
<li>Run simulation n times → get Y₁, Y₂, ..., Yₙ (independent outputs)</li>
<li>Calculate point estimate: Ȳ = (1/n)ΣYᵢ</li>
<li>Calculate variance: S² = Σ(Yᵢ-Ȳ)²/(n-1)</li>
<li>Calculate confidence interval: Ȳ ± t<sub>α/2, n−1</sub> × S/√n</li>
</ol>
<p><strong>Example:</strong> 5 replications of a bank simulation give average wait times: 12.5, 14.2, 11.8, 13.6, 12.9 min</p>
<p>Ȳ = 13.0, S = 0.935</p>
<p>95% CI = 13.0 ± 2.776 × 0.935/√5 = 13.0 ± 1.16 = (11.84, 14.16) minutes</p>
<p>We are 95% confident the true average wait time is between 11.84 and 14.16 minutes.</p>`}],
   answer:`<h4>Answer</h4>
<h4>Why Simulation Output Must Be Analyzed</h4>
<p>Simulation outputs are <strong>random variables</strong> because the inputs include random components. A single simulation run produces only estimates, not exact values. Without statistical analysis:</p>
<ul>
<li>Results may be misleading due to random variation</li>
<li>We cannot determine the accuracy or reliability of results</li>
<li>Decision makers cannot know how confident they should be in the findings</li>
</ul>

<h4>Replication of Runs</h4>
<p>Running the simulation <strong>n times with different random seeds</strong>. Each run is independent.</p>
<p>Let Y₁, Y₂, ..., Yₙ be outputs of n replications (IID random variables):</p>
<ul>
<li>Point estimate: Ȳ = (1/n) × ΣYᵢ</li>
<li>Variance: S² = (1/(n-1)) × Σ(Yᵢ - Ȳ)²</li>
<li>95% CI: Ȳ ± t<sub>0.025, n−1</sub> × S/√n</li>
</ul>
<p>Purpose: Get independent observations, estimate variability, calculate confidence intervals.</p>

<h4>Elimination of Initial Bias</h4>
<p>At simulation start, the system is in an unrealistic state (empty/idle). Methods:</p>
<ol>
<li><strong>Long run:</strong> Run long enough that initial bias becomes negligible</li>
<li><strong>Truncation:</strong> Delete initial observations (use Welch's method to find deletion point)</li>
<li><strong>Moving average:</strong> Identify when steady state begins</li>
<li><strong>Start in busy state:</strong> Initialize with typical operating conditions</li>
</ol>`},
  {year:"2014 F, 2010 F, 2010 C", marks:"4", repeats:5, q:"Why the output of simulation has to be analyzed?", occ:[{year:"2015 F", marks:"2", q:"Why simulation output is analyzed?"}],
   answer:`<h4>Answer</h4>

<p><strong>In one line:</strong> the output of a simulation is not an answer, it is a <em>sample</em>. Reading a number straight off one run and treating it as the truth of the system is the single commonest mistake in simulation practice, and the whole subject of output analysis exists to stop it.</p>

<h4>Why the output has to be analysed</h4>

<ol>

<li><strong>The output is a random variable.</strong> Because arrivals, service times and failures are random, each run produces different observations. The quantity the manager wants — the <em>true</em> mean waiting time — is the mean of a distribution, and a run gives only one realisation of it. A point estimate alone is meaningless without an indication of its precision.</li>

<li><strong>To attach a precision to every estimate.</strong> Analysis turns the raw sample into a <em>confidence interval</em>: "the mean wait is 8.6 minutes, 95 % confident it lies between 7.9 and 9.3". Without an interval there is no way to tell whether a difference between two designs is real or just noise.</li>

<li><strong>To remove the initial bias (warm-up / transient).</strong> A simulation almost always starts from an artificial state — an empty bank at 9 a.m. with no customers. The early observations are therefore unrepresentative: queues have not built up and the server is under-utilised. Those observations must be discarded (or the run started from a realistic state) before any average is computed.</li>

<li><strong>Because the observations are correlated.</strong> The waiting time of customer n is closely related to that of customer n&#8722;1, so the classical formulas that assume independent observations — s/&#8730;n — understate the true variance. Output analysis supplies the correct methods: independent replications, batch means, regeneration.</li>

<li><strong>To decide how long to run and how many replications are needed.</strong> The width of the interval shrinks as 1/&#8730;n, so analysis answers the practical question: how much computing time must I spend for the accuracy I need? It also determines when a steady state has been reached.</li>

<li><strong>To compare alternatives on a fair basis.</strong> Two designs must be run with the same random-number streams (common random numbers) and compared by a paired test; otherwise the difference between the runs may be nothing but the difference in the random draws.</li>

<li><strong>Because the distribution matters, not only the mean.</strong> A mean wait of 5 minutes may mean everyone waits 5 minutes, or that most customers wait nothing while a few wait an hour. Analysis exposes variability, the maximum and the percentiles — which is what people actually experience.</li>

<li><strong>To avoid publishing a wrong decision.</strong> Simulation studies are used to justify capital spending on servers, beds, runways and machines. A decision based on an unanalysed single run can be worse than no simulation at all, because it carries false authority.</li>

</ol>

<p><strong>What analysis consists of:</strong> (i) deciding whether the model is terminating or steady-state; (ii) removing or reducing the initial-bias period; (iii) obtaining independent observations — by <em>replication of runs</em>, by <em>batch means</em> or by the regenerative method; (iv) computing point and interval estimates for every performance measure; (v) testing the alternatives statistically; and (vi) reporting the number of runs, the run length and the assumptions behind the intervals.</p>`},
  {year:"2015 F", marks:"3", repeats:2, q:"Explain estimation method for analysis of simulation output", occ:[{year:"2015 F", marks:"2+3", q:"Why simulation output is analyzed? Explain estimation method for analysis of simulation output"}, {year:"2012 C", marks:"", q:"Estimation method in simulation output ~alysis_ I'"}],
   answer:`<h4>Answer</h4>

<h4>The estimation problem</h4>

<p>A simulation produces observations Y&#8321;, Y&#8322;, &#8230;, Y&#8345; of some performance measure. The quantity we want is the <strong>true (expected) value</strong> &#952; = E[Y], and the job of output analysis is to produce (i) a <strong>point estimate</strong> of it and (ii) an <strong>interval estimate</strong> that states how much the point estimate can be trusted.</p>

<h4>1. Point estimation</h4>

<div class="formula-box"><span class="fb-label">Sample mean</span>

&#952;&#770; = (1/n) &#931; Y&#7522;&nbsp;&nbsp;&nbsp;where n is the number of observations AFTER the warm-up period is discarded

Sample variance&nbsp; S&#178; = &#931;(Y&#7522; &#8722; &#952;&#770;)&#178; / (n &#8722; 1)</div>

<p>The mean of the retained observations is the usual point estimate. Two precautions belong to the estimate itself: the warm-up (initial-bias) observations are removed first, and in a terminating simulation the estimator is the mean of <em>independent replications</em> of the whole run rather than the mean over one long run.</p>

<h4>2. Interval estimation</h4>

<div class="formula-box"><span class="fb-label">Confidence interval for the mean</span>

&#952;&#770; &#177; t&#8202;&#945;/2,&#8202;n&#8722;1 &#183; S / &#8730;n&nbsp;&nbsp;&nbsp;(half-width h = t &#183; S/&#8730;n)

95 % confidence, n &#8722; 1 degrees of freedom; t &#8776; z = 1.96 for large n</div>

<p>Interpretation to write down: if the simulation were repeated many times, 95 % of the intervals so constructed would contain the true value &#952;. It is a statement about the <em>procedure</em>, not about one interval.</p>

<h4>3. The independence problem — which method to use</h4>

<table class="comparison-table">

<tr><th>Method</th><th>How it works</th><th>When to use it</th></tr>

<tr><td><strong>Replication method</strong></td><td>Run n independent replications with different random-number streams; each run contributes ONE observation (its own mean). The n means are independent, so the t-interval above is valid.</td><td>Terminating systems, and the safest general choice.</td></tr>

<tr><td><strong>Batch-means method</strong></td><td>Run once for a long time; discard the warm-up; split the rest into k equal batches and use the k batch means as the observations.</td><td>Steady-state systems; batch size must be large enough to make the means nearly independent.</td></tr>

<tr><td><strong>Regenerative method</strong></td><td>Start observations afresh at "regeneration points" where the system probabilistically restarts (e.g. queue empty AND server idle), giving genuinely independent cycles.</td><td>Systems with identifiable regeneration points.</td></tr>

<tr><td><strong>Spectral / autoregressive</strong></td><td>Estimates the autocovariance structure directly and corrects the variance.</td><td>Advanced work; rarely needed on this course.</td></tr>

</table>

<div class="worked">

<div class="worked-head"><span>Estimation in one line of arithmetic</span><span class="meta">5 replications, 95 %</span></div>

<div class="worked-givens">

<div><span>Replication means</span><b>12.5, 14.2, 11.8, 13.6, 12.9 min</b></div>

<div><span>n</span><b>5 &nbsp;(df = 4)</b></div>

<div><span>t&#8202;&#8320;.&#8320;&#8322;&#8325;,&#8324;</span><b>2.776</b></div>

</div>

<ol class="worked-steps">

<li><span class="worked-calc">Point estimate: &#952;&#770; = 65.0 / 5 = 13.0 min</span></li>

<li><span class="worked-calc">S&#178; = 3.50 / 4 = 0.875, so S = 0.9354</span></li>

<li><span class="worked-calc">Half-width = 2.776 &#215; 0.9354 / &#8730;5 = 1.161 min</span></li>

</ol>

<p class="worked-result">Estimated mean wait = <strong>13.0 &#177; 1.16 min</strong>, i.e. the 95 % confidence interval is (11.8, 14.2) min.</p>

</div>

<p><strong>Relative precision and run length:</strong> the half-width is often reported as a percentage of the mean &mdash; here 1.161/13.0 = 8.9 %. If a 5 % half-width were required, the number of replications must be increased: n &#8776; (t&#183;S/h)&#178; = (2.776 &#215; 0.9354/0.65)&#178; &#8776; 16 replications, which is exactly the sort of design question output analysis is asked to answer.</p>`},
  {year:"2015 F", marks:"5", repeats:1, q:"Simulation Run Statistics (Short Note)",
   answer:`<h4>Answer</h4>
<p><strong>Simulation run statistics</strong> are the measures collected during and after simulation runs to evaluate system performance:</p>
<ul>
<li><strong>Mean (Average):</strong> Central tendency of the output measure (e.g., average wait time)</li>
<li><strong>Variance/Standard Deviation:</strong> Spread of results around the mean</li>
<li><strong>Minimum & Maximum:</strong> Range of observed values</li>
<li><strong>Utilization:</strong> Fraction of time a resource (server) is busy</li>
<li><strong>Throughput:</strong> Number of entities processed per unit time</li>
</ul>
<p><strong>Two types:</strong></p>
<ul>
<li><strong>Time-averaged:</strong> Weighted by time duration (e.g., average queue length over 8 hours)</li>
<li><strong>Observation-based:</strong> Simple average of individual observations (e.g., average wait per customer)</li>
</ul>
<p>These statistics are used with confidence intervals from replications to make decisions about the system.</p>`}
]
};

;
/* ch8.js */
window.CHAPTERS = window.CHAPTERS || {};
window.CHAPTERS[8] = {
learn: `
<h2>8.1 Basic Concept of Simulation Tools</h2>
<p>Simulation tools are software packages designed specifically for building and running simulation models. They reduce programming effort and provide built-in features for model development.</p>
<h3>Why Use Simulation Tools?</h3>
<ul>
<li><strong>Reduced programming effort:</strong> Pre-built components for common operations</li>
<li><strong>Built-in statistical analysis:</strong> Automatic data collection and reporting</li>
<li><strong>Standardized model building:</strong> Consistent methodology</li>
<li><strong>Faster development:</strong> Less time from concept to working model</li>
<li><strong>Automatic event scheduling:</strong> Event management handled by the system</li>
<li><strong>Animation and visualization:</strong> Visual representation of model execution</li>
</ul>

<h3>Types of Simulation Languages</h3>
<table class="comparison-table">
<tr><th>General-Purpose Languages</th><th>Special-Purpose Simulation Languages</th></tr>
<tr><td>C, C++, Java, Python, FORTRAN</td><td>GPSS, SIMSCRIPT, SIMULA, MODELICA, SLAM, Arena, CSSL</td></tr>
<tr><td>Flexible but requires more coding</td><td>Built-in simulation constructs</td></tr>
<tr><td>No built-in simulation support</td><td>Automatic event scheduling, statistics</td></tr>
<tr><td>Steep learning curve for simulation</td><td>Easier for simulation-specific tasks</td></tr>
</table>

<h2>8.2 CSSLs and GPSS</h2>
<h3>CSSL (Continuous System Simulation Language)</h3>
<p>A family of languages designed for <strong>continuous system simulation</strong> using differential equations.</p>
<p><strong>Examples:</strong> CSMP (Continuous System Modeling Program), CSSL-IV, ACSL</p>
<h4>CSSL Program Structure</h4>
<table class="comparison-table">
<tr><th>Section</th><th>Purpose</th></tr>
<tr><td><strong>INITIAL</strong></td><td>Set initial values of variables, define parameters</td></tr>
<tr><td><strong>DYNAMIC</strong></td><td>Define the differential equations and system behavior over time</td></tr>
<tr><td><strong>TERMINAL</strong></td><td>Post-simulation calculations, output results, clean up</td></tr>
</table>

<h3>GPSS (General Purpose Simulation System)</h3>
<div class="concept-box important">
<h4>Most Important Topic in This Chapter</h4>
<p>GPSS is asked in almost every exam paper! Know the block diagram symbols and how to model systems.</p>
</div>
<p>GPSS is a <strong>block-oriented language</strong> designed for <strong>discrete-event simulation</strong>. It uses the concept of <strong>transactions</strong> (temporary entities) that flow through <strong>blocks</strong>.</p>

<div class="concept-box">
<h4>What GPSS is — the points the notes make</h4>
<ul>
<li>GPSS is a <strong>discrete-time, general-purpose</strong> programming language: the <strong>simulation clock advances in discrete steps</strong>, not continuously.</li>
<li>A system is modelled as <strong>transactions entering the system and being passed from one service to another</strong>.</li>
<li>A GPSS model is a <strong>network of block diagrams</strong>, each block with its own name and function — GPSS supplies <strong>48 different block types</strong>.</li>
<li>It is <strong>less flexible than SIMULA or SIMSCRIPT, but easier to use and the most popular</strong> of the simulation languages. That contrast is a standard question.</li>
<li>It was designed for <strong>analysts who were not necessarily computer programmers</strong> — which is why the model is drawn as blocks rather than written as code.</li>
<li>It is <strong>particularly well suited to factory / manufacturing</strong> problems.</li>
</ul>
</div>

<h4>Key Concepts</h4>
<ul>
<li><strong>Transactions:</strong> Temporary entities that move through the system (like customers)</li>
<li><strong>Blocks:</strong> Operations performed on transactions (like service stations)</li>
<li><strong>Facilities:</strong> Resources that can serve one transaction at a time</li>
<li><strong>Storages:</strong> Resources that can serve multiple transactions simultaneously</li>
</ul>

<h4>GPSS Block Diagram Symbols</h4>
<table class="comparison-table">
<tr><th>Block</th><th>Symbol Shape</th><th>Function</th></tr>
<tr><td><strong>GENERATE</strong></td><td>Semicircle (flat side down)</td><td>Create transactions (arrivals). Parameters: mean inter-arrival time, spread</td></tr>
<tr><td><strong>TERMINATE</strong></td><td>Circle (○)</td><td>Destroy transactions (departures). Decrements termination counter</td></tr>
<tr><td><strong>SEIZE</strong></td><td>Rectangle with notch</td><td>Capture a facility (server). Transaction "owns" the facility</td></tr>
<tr><td><strong>RELEASE</strong></td><td>Rectangle with notch (opposite)</td><td>Free a facility for other transactions</td></tr>
<tr><td><strong>ADVANCE</strong></td><td>Rectangle</td><td>Delay transaction for specified time (service time)</td></tr>
<tr><td><strong>QUEUE</strong></td><td>Rectangle</td><td>Enter a queue — records queue statistics</td></tr>
<tr><td><strong>DEPART</strong></td><td>Rectangle</td><td>Leave a queue — stops recording wait time</td></tr>
<tr><td><strong>ENTER</strong></td><td>Rectangle</td><td>Enter a storage (multi-server facility)</td></tr>
<tr><td><strong>LEAVE</strong></td><td>Rectangle</td><td>Leave a storage</td></tr>
<tr><td><strong>TRANSFER</strong></td><td>Diamond</td><td>Route transactions to different blocks (branching)</td></tr>
<tr><td><strong>TEST</strong></td><td>Diamond</td><td>Conditional test — route based on condition</td></tr>
<tr><td><strong>START</strong></td><td>Control</td><td>Begin simulation, set termination counter</td></tr>
</table>

<div class="concept-box warn">
<h4>Drawing the blocks correctly</h4>
<p><strong>GENERATE is a semicircle, not a triangle.</strong> The notes draw it as a half-oval sitting on the line; the only diamond in the diagram is TRANSFER (and TEST). Marks are lost for a wrong symbol even when the program is right, so draw GENERATE as the semicircle and TERMINATE as the plain circle.</p>
</div>

<h4>Block syntax — what each operand means</h4>
<p>The symbols say which block to use; the operands say what to write in it. These are the ones the notes spell out:</p>
<table class="comparison-table">
<tr><th>Block</th><th>Syntax</th><th>Operands</th></tr>
<tr><td><strong>GENERATE</strong></td><td>GENERATE A,B</td><td>A = mean inter-arrival time, B = modifier (spread)</td></tr>
<tr><td><strong>QUEUE</strong></td><td>QUEUE A</td><td>A = name of the queue. Instructs GPSS to start gathering queuing statistics for that queue</td></tr>
<tr><td><strong>DEPART</strong></td><td>DEPART A</td><td>A = name of the queue. The transaction is leaving it — stop timing the wait</td></tr>
<tr><td><strong>SEIZE</strong></td><td>SEIZE A</td><td>A = name of the facility. Taken only if it is free</td></tr>
<tr><td><strong>RELEASE</strong></td><td>RELEASE A</td><td>A = name of the facility. Gives up ownership of it</td></tr>
<tr><td><strong>ADVANCE</strong></td><td>ADVANCE A,B</td><td>A = mean service time, B = modifier</td></tr>
<tr><td><strong>TERMINATE</strong></td><td>TERMINATE A</td><td>A = amount by which the simulation counter is decremented</td></tr>
<tr><td><strong>TRANSFER</strong></td><td>TRANSFER A,B,C</td><td>Sends the transaction to one of two labelled locations. The notes define A = probability value (0 to 1), B = proportion of (1&#8722;A) transactions going to that labelled location, C = proportion A going to that location</td></tr>
</table>

<div class="example-box">
<h4>GPSS Model: Simple Bank Queue</h4>
<p>Customers arrive → wait in queue → get served by teller → leave</p>
<p><strong>Block Diagram:</strong></p>
<ol>
<li><strong>GENERATE</strong> 5,2 → Create customers (mean=5 min, spread=±2 min)</li>
<li><strong>QUEUE</strong> TLINE → Enter the teller line</li>
<li><strong>SEIZE</strong> TELLER → Capture the teller</li>
<li><strong>DEPART</strong> TLINE → Leave the queue</li>
<li><strong>ADVANCE</strong> 4,1 → Service time (mean=4 min, spread=±1 min)</li>
<li><strong>RELEASE</strong> TELLER → Free the teller</li>
<li><strong>TERMINATE</strong> 1 → Customer leaves (decrement counter by 1)</li>
<li><strong>START</strong> 100 → Simulate 100 customers</li>
</ol>
</div>

<h4>Four GPSS programs from the class notes</h4>
<p>These are the worked models the notes carry, written out as programs. Every one follows the same skeleton — <strong>GENERATE → QUEUE → SEIZE → DEPART → ADVANCE → RELEASE → TERMINATE</strong> — so once the skeleton is memorised, only two things change between questions: the two time values, and how the transaction ends.</p>

<div class="example-box">
<h4>1. Barber shop — a customer every 10 ± 2 min, a haircut 13 ± 2 min</h4>
<p><em>“Create a GPSS model and program it to simulate a barber shop for a day (9 AM – 4 PM) where customers enter the shop every (10 ± 2) minutes and a barber takes (13 ± 2) minutes for a haircut.”</em></p>
<p>The shortest correct answer uses only three blocks, because a single barber with nobody to interrupt him needs no queue at all:</p>
<div class="code-block">GENERATE  10,2      // a customer arrives every 10 ± 2 minutes
ADVANCE   13,2      // the haircut takes 13 ± 2 minutes
TERMINATE 1         // the customer leaves
</div>
<p>The full model — the one to draw when the question says “create a model” — adds the waiting line and the barber as a facility:</p>
<div class="code-block">GENERATE  10,2        // a customer arrives every 10 ± 2 minutes
QUEUE     SIT         // joins the waiting line
SEIZE     HAIRCUT     // takes the barber, if he is free
DEPART    SIT         // leaves the line, the haircut starts
ADVANCE   13,2        // the haircut takes 13 ± 2 minutes
RELEASE   HAIRCUT     // frees the barber
TERMINATE 1           // the customer leaves
</div>
<p><strong>Stopping at 4 PM.</strong> A GPSS run ends when its termination counter reaches zero, so “for a day” has to be modelled. The shop is open 9 AM – 4 PM = <strong>420 minutes</strong>, and the usual way is a second, independent transaction that simply waits out the day:</p>
<div class="code-block">GENERATE  420       // the “timer” transaction
TERMINATE 1         // …and the run stops
START     1         // one terminating transaction ends the simulation
</div>
<span class="worked-note">The three-block version and the seven-block version are the same model — the short one silently assumes no customer ever waits. Say which assumption you are making, and give the run length: 420 minutes, not “a day”.</span>
</div>

<div class="example-box">
<h4>2. Supermarket checkout</h4>
<p><em>“Use GPSS to simulate a supermarket model.”</em></p>
<div class="code-block">GENERATE  5,1                  // shoppers arrive every 5 ± 1 minutes
QUEUE     CHECKOUT-QUEUE       // join the checkout queue
SEIZE     CHECKOUT-QUEUE       // take the checkout, if it is free
DEPART    CHECKOUT-QUEUE       // leave the queue, paying starts
ADVANCE   3,1                  // paying takes 3 ± 1 minutes
RELEASE   CHECKOUT-QUEUE       // free the checkout
TERMINATE 1                    // the shopper leaves
</div>
<span class="worked-note">The same seven blocks as the barber shop. Note the naming convention: QUEUE and DEPART take a <em>queue</em>, while SEIZE and RELEASE take a <em>facility</em>. The notes use one name for both here; naming them separately (QUEUE CHECKOUT-QUEUE, SEIZE CHECKOUT) is safer in a full answer.</span>
</div>

<div class="example-box">
<h4>3. Manufacturing shop with an inspector — 15 % rejected</h4>
<p><em>“A machine tool in a manufacturing shop is turning out parts at a rate of one every 7 minutes. As they are finished the parts go to an inspector who takes (5 ± 2) minutes to examine one and rejects 15 % of the parts.”</em></p>
<div class="code-block">GENERATE  7,0            // the machine produces a part every 7 minutes
QUEUE     1              // the parts wait for the inspector
SEIZE     1              // take the inspector, if he is free
DEPART    1              // leave the queue, inspection starts
ADVANCE   5,2            // inspection takes 5 ± 2 minutes
RELEASE   1              // free the inspector
TRANSFER  0.15,ACC,REJ   // 15 % of the parts are rejected
ACC       TERMINATE 1    // an accepted part leaves the shop
REJ       TERMINATE 1    // a rejected part leaves the shop
</div>
<span class="worked-note">The first model that needs TRANSFER (the diamond): one stream of transactions splits into two ends. ACC and REJ are the labels of the two blocks the branch goes to, so write them on the block diagram too — the operands refer to them. The notes write this block as “TRANSFER 0.15 Acc Rej”, i.e. the same three operands.</span>
</div>

<div class="example-box">
<h4>4. Soap testing — 90 % good</h4>
<p><em>“In a manufacturing company soap comes to the testing room every 10 seconds with an offset value 2 seconds. In the testing room it takes 30 seconds to test whether a soap is of good quality or not. If it is good quality then it is accepted, otherwise it is rejected. It is found that 90 % of soap is of good quality. Show GPSS simulation.”</em></p>
<div class="code-block">GENERATE  10,2          // a soap arrives every 10 ± 2 seconds
QUEUE     1             // soaps wait for the testing room
SEIZE     1             // take the tester, if it is free
DEPART    1             // leave the queue, testing starts
ADVANCE   30,0          // testing takes 30 seconds (B = 0, no spread)
RELEASE   1             // free the tester
TRANSFER  0.1,ACC,REJ   // 10 % are rejected, because 90 % are good
ACC       TERMINATE 1   // a good soap leaves
REJ       TERMINATE 1   // a rejected soap leaves
</div>
<span class="worked-note">Two traps. First the probability: the question gives 90 % <em>good</em>, but the branch that fires is the <em>rejected</em> one, so the operand is 0.1, not 0.9 — the same convention as the inspector above, where the notes' A is the rejected fraction. Second the “offset value 2”: that is the GENERATE modifier for the arrivals (10 ± 2 seconds), while testing has no spread, so ADVANCE takes B = 0.</span>
</div>

<h2>8.3 Discrete Systems Modeling and Simulation</h2>
<p>In <strong>discrete-event simulation</strong>, state changes occur only at discrete points in time (events).</p>

<h3>Components of Discrete-Event Simulation</h3>
<ul>
<li><strong>System State:</strong> Variables describing the system at any time</li>
<li><strong>Simulation Clock:</strong> Current simulated time</li>
<li><strong>Event List:</strong> List of future events scheduled to occur</li>
<li><strong>Statistical Counters:</strong> Accumulate statistics about system performance</li>
<li><strong>Initialization Routine:</strong> Set initial values</li>
<li><strong>Timing Routine:</strong> Determine next event from event list</li>
<li><strong>Event Routines:</strong> Process each type of event</li>
<li><strong>Report Generator:</strong> Calculate and output statistics</li>
</ul>

<h3>Clock Advancing Approaches</h3>
<table class="comparison-table">
<tr><th>Next-Event Time Advance</th><th>Fixed-Increment Time Advance</th></tr>
<tr><td>Clock jumps to time of next scheduled event</td><td>Clock advances by fixed Δt each step</td></tr>
<tr><td>Skips idle periods — more efficient</td><td>Checks for events at each increment</td></tr>
<tr><td>Variable time steps</td><td>Fixed time steps</td></tr>
<tr><td>Most commonly used</td><td>Simpler but less efficient</td></tr>
<tr><td>Used in GPSS, SIMSCRIPT</td><td>Used when many events occur continuously</td></tr>
</table>

<figure class="figure-wrap">

<svg class="figure wide" viewBox="0 0 900 352" role="img" aria-label="Comparison of the two clock-advancing approaches. On the top axis for next-event time advance the clock jumps from t0 at the start to t1 an arrival, to t2 a departure, to t3 an arrival, to t4 a departure and to t5 the end, skipping the idle stretches in between. On the bottom axis for fixed-increment time advance the clock steps by a constant delta t at every tick whether or not an event occurs.">

<defs>
<marker id="fg8a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker>
<marker id="fg8b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head acc"/></marker>
</defs>

<text class="fig-t sm start" x="20" y="26">Next-event time advance — the clock jumps to the time of the next scheduled event</text>

<path class="fig-axis" d="M60,100 H845"/>
<path class="fig-edge pri thin" d="M60,100 V86 M120,100 V86 M250,100 V86 M420,100 V86 M620,100 V86 M790,100 V86"/>
<circle class="fig-dot" cx="60" cy="100" r="4.5"/>
<circle class="fig-dot" cx="120" cy="100" r="4.5"/>
<circle class="fig-dot" cx="250" cy="100" r="4.5"/>
<circle class="fig-dot" cx="420" cy="100" r="4.5"/>
<circle class="fig-dot" cx="620" cy="100" r="4.5"/>
<circle class="fig-dot" cx="790" cy="100" r="4.5"/>

<text class="fig-t sm" x="60" y="122">t₀</text>
<text class="fig-t sm" x="120" y="122">t₁</text>
<text class="fig-t sm" x="250" y="122">t₂</text>
<text class="fig-t sm" x="420" y="122">t₃</text>
<text class="fig-t sm" x="620" y="122">t₄</text>
<text class="fig-t sm" x="790" y="122">t₅</text>

<text class="fig-t sm" x="60" y="142">start</text>
<text class="fig-t sm" x="120" y="142">arrival</text>
<text class="fig-t sm" x="250" y="142">departure</text>
<text class="fig-t sm" x="420" y="142">arrival</text>
<text class="fig-t sm" x="620" y="142">departure</text>
<text class="fig-t sm" x="790" y="142">end</text>

<path class="fig-edge pri" d="M124,74 H246" marker-start="url(#fg8a)" marker-end="url(#fg8a)"/>
<path class="fig-edge pri" d="M254,74 H416" marker-start="url(#fg8a)" marker-end="url(#fg8a)"/>
<path class="fig-edge pri" d="M424,74 H616" marker-start="url(#fg8a)" marker-end="url(#fg8a)"/>
<path class="fig-edge pri" d="M624,74 H786" marker-start="url(#fg8a)" marker-end="url(#fg8a)"/>
<text class="fig-t sm start" x="20" y="60">the clock jumps — nothing between two events is ever simulated</text>

<text class="fig-t sm start" x="20" y="200">Fixed-increment time advance — the clock moves on by the same Δt every step</text>

<path class="fig-axis" d="M60,270 H845"/>
<path class="fig-edge thin" d="M60,270 V258 M92,270 V258 M124,270 V258 M156,270 V258 M188,270 V258 M220,270 V258 M252,270 V258 M284,270 V258 M316,270 V258 M348,270 V258 M380,270 V258 M412,270 V258 M444,270 V258 M476,270 V258 M508,270 V258 M540,270 V258 M572,270 V258 M604,270 V258 M636,270 V258 M668,270 V258 M700,270 V258 M732,270 V258 M764,270 V258 M796,270 V258 M828,270 V258"/>
<circle class="fig-dot acc" cx="156" cy="270" r="4.5"/>
<circle class="fig-dot acc" cx="444" cy="270" r="4.5"/>
<text class="fig-t sm acc" x="108" y="252">Δt</text>
<text class="fig-t sm acc" x="156" y="292">event</text>
<text class="fig-t sm acc" x="444" y="292">event</text>

<text class="fig-t sm start" x="20" y="322">A step is taken every Δt whether or not anything happens — simpler to code, but it burns time</text>
<text class="fig-t sm start" x="20" y="340">in the idle stretches, and it can step straight over an event that falls between two ticks.</text>

</svg>

<figcaption>Fig 8.1 — The two clock-advancing approaches of §8.3 drawn on the same time base. Top: the event list decides the next clock value, so the clock only ever sits at an event time. Bottom: the clock is a counter 0, Δt, 2Δt, … and events are noticed only when a tick lands on them. The middle table of §8.3 is this picture in words — next-event skips idle periods, fixed-increment cannot.</figcaption>

</figure>

<h2>8.4 Continuous Systems Modeling and Simulation</h2>
<p>Continuous simulation languages (CSSLs) model systems where state changes continuously over time. Models are specified as sets of <strong>differential equations</strong>.</p>
<p><strong>Numerical methods</strong> (Euler, Runge-Kutta) are used to solve the equations at each time step.</p>
<p><strong>CSMP Example:</strong> For dx/dt = -2x with x(0)=10:</p>
<ul>
<li>INITIAL: X = 10.0</li>
<li>DYNAMIC: XDOT = -2.0*X, X = INTGRL(10.0, XDOT)</li>
<li>TERMINAL: PRINT X</li>
</ul>

<h2>8.5 Structural, Data and Control Statements</h2>
<h3>SIMSCRIPT</h3>
<p>An <strong>event-oriented</strong> simulation language with three main concepts:</p>
<ul>
<li><strong>Entities:</strong> Objects in the system (permanent and temporary)</li>
<li><strong>Attributes:</strong> Properties of entities</li>
<li><strong>Sets:</strong> Collections of entities (like queues)</li>
</ul>
<h4>Program Organization</h4>
<table class="comparison-table">
<tr><th>Section</th><th>Purpose</th></tr>
<tr><td><strong>Preamble</strong></td><td>Declarations — define entities, attributes, sets, events</td></tr>
<tr><td><strong>Main</strong></td><td>Initialization — set initial conditions, schedule first events</td></tr>
<tr><td><strong>Event Routines</strong></td><td>Define what happens when each event occurs</td></tr>
</table>
<p>That three-part view is SIMSCRIPT's standard shape. The class notes answer the same question — <em>“how is a program organized in SIMSCRIPT?”</em> — with <strong>seven sections</strong>, and that is the version to write out in the exam:</p>
<table class="comparison-table">
<tr><th>#</th><th>Section</th><th>What goes in it</th></tr>
<tr><td>1</td><td><strong>Declaration section</strong></td><td>Defines the elements of the simulation model — arrays and data types, and the entities, resources and parameters to be used. For a queuing system: <code>INTEGER n_customers, service_time, total_service_time</code> and <code>REAL Arrival_Rate</code></td></tr>
<tr><td>2</td><td><strong>Initialization section</strong></td><td>Sets the initial values of the variables and resources: <code>n_customers = 0</code>, <code>total_service_time = 0</code>, <code>arrival_rate = 0.5</code></td></tr>
<tr><td>3</td><td><strong>Event scheduling</strong></td><td>SIMSCRIPT is event-driven: events are scheduled to occur at specific times, and each event corresponds to a change in the system — arrival of a customer, waiting in a queue, service to the customer</td></tr>
<tr><td>4</td><td><strong>Simulation logic</strong></td><td>Three things together: <strong>processes</strong> (procedures or functions defining how entities move through the system), <strong>event handlers</strong> (the logic to execute when an event occurs), and <strong>control statements</strong> (<code>if/else</code>, loops, branching — to manage the flow and take decisions)</td></tr>
<tr><td>5</td><td><strong>Run control</strong></td><td>The program runs until a specified condition is met</td></tr>
<tr><td>6</td><td><strong>Reporting and output</strong></td><td>After the run, the reports and output data: statistics, performance metrics, results</td></tr>
<tr><td>7</td><td><strong>Termination</strong></td><td>The run ends when a predefined termination condition is met — completing a specific number of events, or reaching a particular time</td></tr>
</table>

<div class="example-box">
<h4>A worked SIMSCRIPT program</h4>
<p>The same small queuing model written out, so the seven sections can be seen in place: the entities are declared first, each event gets its own handler, and the main logic schedules the first event and then steps the clock.</p>
<div class="code-block">// 1. Declaration of entities and variables
entity customer;
entity server;
integer queue_size;

// 4. Event handler for processing a customer
event process_customer() {
    print("processing customer");
    wait(3);
    print("customer processed");
}

// 4. Event handler for a customer arrival
event customer_arrival() {
    print("customer arrived");
    schedule(process_customer, 0);
}

// 3, 5 and 7. Main logic, run control and termination
start_simulation() {
    schedule(customer_arrival, 1);
    for (time_step = 1; time_step &lt;= 10; time_step++) {
        run_event(time_step);
    }
    print("simulation complete");
}

start_simulation();
</div>
<span class="worked-note">Three things the marker looks for: the <strong>entities declared before anything else</strong>, each <strong>event written as its own handler</strong>, and the logic that <strong>schedules</strong> the first event and then advances the clock — here <code>run_event(time_step)</code> for ten steps, after which the run terminates.</span>
</div>

<h3>Statement Types</h3>
<ul>
<li><strong>Structural Statements:</strong> Define system structure (entities, resources, processes)</li>
<li><strong>Data Statements:</strong> Define input data, parameters, distributions</li>
<li><strong>Control Statements:</strong> Control simulation execution (START, STOP, RESET, CLEAR)</li>
</ul>

<h2>8.6 Feedback Systems: Typical Applications</h2>
<p>Feedback systems in simulation language context involve modeling systems where output influences input.</p>
<h3>Applications</h3>
<ul>
<li><strong>Home Heating:</strong> Thermostat measures temperature → controls furnace → temperature changes → thermostat adjusts (negative feedback loop)</li>
<li><strong>Aircraft Autopilot:</strong> Gyroscope detects heading error → adjusts control surfaces → aircraft changes heading → new error measured</li>
<li><strong>Industrial Process Control:</strong> Sensor measures process variable → controller adjusts actuator → process changes → sensor remeasures</li>
<li><strong>Economic Models:</strong> Price increase → demand decrease → supply adjustment → new price (market feedback)</li>
</ul>

<h3>Distributed Lag Model</h3>
<p>A model where the output depends on current AND past inputs:</p>
<div class="formula-box">Y(t) = Σ wᵢ × X(t-i) for i = 0 to k</div>
<p>where wᵢ are weights and X(t-i) are past inputs. Used in economics (effect of investment on GDP) and engineering (thermal systems with delay).</p>
`,

quiz: [
  {q:"GPSS stands for:", options:["General Process Simulation System","General Purpose Simulation System","Global Programming Simulation Software","Generic Process Simulation Software"], answer:1, explanation:"GPSS = General Purpose Simulation System, a block-oriented language for discrete-event simulation."},
  {q:"In GPSS, the GENERATE block:", options:["Destroys transactions","Creates transactions (arrivals)","Captures a facility","Records queue statistics"], answer:1, explanation:"GENERATE creates new transactions (like customer arrivals) and introduces them into the model."},
  {q:"The GENERATE block symbol is a:", options:["Circle","Rectangle","Semicircle","Diamond"], answer:2, explanation:"GENERATE is the semicircle (flat side down) — it creates the flow of transactions. The circle is TERMINATE and the diamond is TRANSFER / TEST. The notes draw GENERATE as the half-oval on the line."},
  {q:"The TERMINATE block:", options:["Creates transactions","Delays transactions","Destroys transactions and decrements counter","Captures a server"], answer:2, explanation:"TERMINATE destroys transactions (departures) and decrements the termination counter."},
  {q:"SEIZE/RELEASE blocks are used for:", options:["Queue management","Facility (server) management","Creating transactions","Timing"], answer:1, explanation:"SEIZE captures a facility (server) and RELEASE frees it for other transactions."},
  {q:"The Next-Event Time Advance method:", options:["Advances clock by fixed Δt","Jumps clock to the next scheduled event","Runs in real time","Never advances the clock"], answer:1, explanation:"Next-Event Time Advance jumps the clock to the time of the next scheduled event, skipping idle periods."},
  {q:"CSSL stands for:", options:["Continuous System Simulation Language","Computer Science Simulation Logic","Complex System Software Language","Control System Simulation Library"], answer:0, explanation:"CSSL = Continuous System Simulation Language, designed for modeling continuous systems using differential equations."},
  {q:"SIMSCRIPT program sections are:", options:["INITIAL, DYNAMIC, TERMINAL","GENERATE, ADVANCE, TERMINATE","Preamble, Main, Event Routines","Input, Process, Output"], answer:2, explanation:"SIMSCRIPT has three sections: Preamble (declarations), Main (initialization), and Event Routines (event processing)."},
  {q:"In a distributed lag model, output depends on:", options:["Only current input","Only past inputs","Current AND past inputs","Future inputs"], answer:2, explanation:"Y(t) = Σwᵢ × X(t-i) — the output depends on both current input X(t) and past inputs X(t-1), X(t-2), etc."},
  {q:"Which is NOT a component of discrete-event simulation?", options:["Event list","Simulation clock","Differential equations","Statistical counters"], answer:2, explanation:"Differential equations are used in CONTINUOUS simulation, not discrete-event simulation."}
],

past: [
  {year:"2025 M", marks:"4", repeats:4, q:"What are the key features of GPSS as a simulation language?", occ:[{year:"2014 F", marks:"3+3", q:"Why is simulation tool required? What is GPSS language & its application?"}, {year:"2014 F", marks:"3", q:"What is GPSS language & its application?"}, {year:"2019 F", marks:"10", q:"Explain GPSS in brief with suitable example"}, {year:"2010 F", marks:"5", q:"Short Note: GPSS"}],
   answer:`<h4>Answer</h4>
<p><strong>Key Features of GPSS:</strong></p>
<ol>
<li><strong>Block-oriented:</strong> Models are built using interconnected blocks that represent operations</li>
<li><strong>Transaction-based:</strong> Temporary entities (transactions) flow through blocks, representing customers, parts, messages</li>
<li><strong>Built-in facilities and storages:</strong> Pre-defined server resources (single-server facilities, multi-server storages)</li>
<li><strong>Automatic statistics:</strong> Queue lengths, utilizations, wait times are automatically tracked</li>
<li><strong>Visual block diagrams:</strong> Each block has a standard symbol — the <strong>semicircle</strong> for GENERATE, the <strong>circle</strong> for TERMINATE, the <strong>diamond</strong> for TRANSFER/TEST (Fig 8.3)</li>
<li><strong>Event scheduling:</strong> Automatic next-event time advance</li>
<li><strong>Easy to learn:</strong> High-level abstraction makes modeling intuitive</li>
</ol>`},
  {year:"2014 F", marks:"10", repeats:4, q:"What do you mean by discrete event simulation? Explain principal approaches for advancing simulation clock.", occ:[{year:"2014 F", marks:"4+6", q:"What do you mean by discrete event simulation? Explain the principal approaches for advancing the simulation clock in discrete event simulation"}, {year:"2010 F", marks:"4+6", q:"Illustrate discrete event simulation. Explain the principal approaches for advancing the simulation clock in discrete event simulation"}],
   answer:`<h4>Answer</h4>
<h4>Discrete-Event Simulation</h4>
<p>A type of simulation where the system <strong>state changes only at discrete points in time</strong> called events. Between events, the system state remains unchanged. The simulation tracks individual events (arrivals, departures, failures) and processes them chronologically.</p>
<p><strong>Components:</strong> System state, simulation clock, event list, statistical counters, initialization routine, timing routine, event routines, report generator.</p>
<h4>Two Approaches for Advancing Simulation Clock</h4>
<figure class="figure-wrap">
<svg class="figure wide" viewBox="0 0 900 352" role="img" aria-label="Comparison of the two clock-advancing approaches. On the top axis for next-event time advance the clock jumps from t0 at the start to t1 an arrival, to t2 a departure, to t3 an arrival, to t4 a departure and to t5 the end, skipping the idle stretches in between. On the bottom axis for fixed-increment time advance the clock steps by a constant delta t at every tick whether or not an event occurs.">
<defs>
<marker id="fg8i" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker>
</defs>
<text class="fig-t sm start" x="20" y="26">Next-event time advance — the clock jumps to the time of the next scheduled event</text>
<path class="fig-axis" d="M60,100 H845"/>
<path class="fig-edge pri thin" d="M60,100 V86 M120,100 V86 M250,100 V86 M420,100 V86 M620,100 V86 M790,100 V86"/>
<circle class="fig-dot" cx="60" cy="100" r="4.5"/>
<circle class="fig-dot" cx="120" cy="100" r="4.5"/>
<circle class="fig-dot" cx="250" cy="100" r="4.5"/>
<circle class="fig-dot" cx="420" cy="100" r="4.5"/>
<circle class="fig-dot" cx="620" cy="100" r="4.5"/>
<circle class="fig-dot" cx="790" cy="100" r="4.5"/>
<text class="fig-t sm" x="60" y="122">t₀</text>
<text class="fig-t sm" x="120" y="122">t₁</text>
<text class="fig-t sm" x="250" y="122">t₂</text>
<text class="fig-t sm" x="420" y="122">t₃</text>
<text class="fig-t sm" x="620" y="122">t₄</text>
<text class="fig-t sm" x="790" y="122">t₅</text>
<text class="fig-t sm" x="60" y="142">start</text>
<text class="fig-t sm" x="120" y="142">arrival</text>
<text class="fig-t sm" x="250" y="142">departure</text>
<text class="fig-t sm" x="420" y="142">arrival</text>
<text class="fig-t sm" x="620" y="142">departure</text>
<text class="fig-t sm" x="790" y="142">end</text>
<path class="fig-edge pri" d="M124,74 H246" marker-start="url(#fg8i)" marker-end="url(#fg8i)"/>
<path class="fig-edge pri" d="M254,74 H416" marker-start="url(#fg8i)" marker-end="url(#fg8i)"/>
<path class="fig-edge pri" d="M424,74 H616" marker-start="url(#fg8i)" marker-end="url(#fg8i)"/>
<path class="fig-edge pri" d="M624,74 H786" marker-start="url(#fg8i)" marker-end="url(#fg8i)"/>
<text class="fig-t sm start" x="20" y="60">the clock jumps — nothing between two events is ever simulated</text>
<text class="fig-t sm start" x="20" y="200">Fixed-increment time advance — the clock moves on by the same Δt every step</text>
<path class="fig-axis" d="M60,270 H845"/>
<path class="fig-edge thin" d="M60,270 V258 M92,270 V258 M124,270 V258 M156,270 V258 M188,270 V258 M220,270 V258 M252,270 V258 M284,270 V258 M316,270 V258 M348,270 V258 M380,270 V258 M412,270 V258 M444,270 V258 M476,270 V258 M508,270 V258 M540,270 V258 M572,270 V258 M604,270 V258 M636,270 V258 M668,270 V258 M700,270 V258 M732,270 V258 M764,270 V258 M796,270 V258 M828,270 V258"/>
<circle class="fig-dot acc" cx="156" cy="270" r="4.5"/>
<circle class="fig-dot acc" cx="444" cy="270" r="4.5"/>
<text class="fig-t sm acc" x="108" y="252">Δt</text>
<text class="fig-t sm acc" x="156" y="292">event</text>
<text class="fig-t sm acc" x="444" y="292">event</text>
<text class="fig-t sm start" x="20" y="322">A step is taken every Δt whether or not anything happens — simpler to code, but it burns time</text>
<text class="fig-t sm start" x="20" y="340">in the idle stretches, and it can step straight over an event that falls between two ticks.</text>
</svg>
<figcaption>Fig 8.1 — The two clock-advancing approaches drawn on the same time base; the same figure as §8.3. Top: the event list decides the next clock value, so the clock only ever sits at an event time. Bottom: the clock is a counter 0, Δt, 2Δt, … and events are noticed only when a tick lands on them. The table below is this picture in words — next-event skips idle periods, fixed-increment cannot.</figcaption>
</figure>
<table>
<tr><th>Next-Event Time Advance</th><th>Fixed-Increment Time Advance</th></tr>
<tr><td>Clock jumps to the time of next scheduled event</td><td>Clock advances by fixed amount Δt each step</td></tr>
<tr><td>Skips idle periods between events</td><td>Checks for events at every increment</td></tr>
<tr><td>Variable time steps</td><td>Constant time steps</td></tr>
<tr><td><strong>More efficient</strong> — most commonly used</td><td>Simpler but potentially wasteful</td></tr>
<tr><td>Used in GPSS, SIMSCRIPT, Arena</td><td>Used when events occur frequently</td></tr>
</table>
<p><strong>Next-Event Process:</strong></p>
<ol>
<li>Scan event list for event with smallest time</li>
<li>Advance clock to that event's time</li>
<li>Execute the event routine</li>
<li>Update statistics and schedule new events</li>
<li>Repeat until termination condition</li>
</ol>`},
  {year:"2011 F", marks:"2+4", repeats:4, q:"What do you mean by Discrete-event simulation? Explain the components and organization of a Discrete event simulation model with flow chart", occ:[{year:"2011 F", marks:"2+4", q:"What do you mean by Discrete~event _s~mulatiop?_ E~lain the components and organization of a Discrete event simulation model with flow chart"}, {year:"2019 F", marks:"4+6", q:"Explain the principle of discrete system simulation. Explain feedback system with its application"}, {year:"2012 C", marks:"5", q:"Explain discrete system simulation"}, {year:"2019 F", marks:"4", q:"Explain the principle of discrete system simulation"}],
   answer:`<h4>Answer</h4>

<h4>What a discrete-event simulation is (2 marks)</h4>

<p>A <strong>discrete-event simulation</strong> models a system whose state changes only at separate instants of time called <em>events</em>. Between two consecutive events the state does not change at all, so nothing needs to be computed and the simulation clock simply jumps to the time of the next event. The model therefore consists of a set of event routines, each of which changes the state and schedules future events.</p>

<h4>Components of a discrete-event simulation model (with their job)</h4>

<table class="comparison-table">

<tr><th>Component</th><th>What it holds / does</th></tr>

<tr><td><strong>System state</strong></td><td>The collection of variables that describe the system at a point in time — number of customers in the queue, whether each server is idle or busy, machine status. It changes only inside event routines.</td></tr>

<tr><td><strong>Simulation clock</strong></td><td>A variable giving the current value of simulated time. It is not the wall clock: it jumps from event to event.</td></tr>

<tr><td><strong>Event list</strong></td><td>The list of future events, each with its scheduled time and type, kept in time order. Selecting the smallest time from it is what drives the simulation.</td></tr>

<tr><td><strong>Statistical counters</strong></td><td>Accumulators for the output measures — total waiting time, number served, area under the queue-length curve, maximum queue, utilisation.</td></tr>

<tr><td><strong>Initialization routine</strong></td><td>Sets the clock to 0, sets the system state to its starting value (usually "empty and idle") and builds the initial event list.</td></tr>

<tr><td><strong>Timing routine</strong></td><td>Finds the event with the smallest scheduled time in the event list and advances the clock to it (next-event time advance). Returns control immediately if the list is empty.</td></tr>

<tr><td><strong>Event routines</strong></td><td>One per event type — arrival, departure, breakdown, repair. Each updates the state, updates the statistical counters and schedules the events that follow from it.</td></tr>

<tr><td><strong>Library routines</strong></td><td>Support routines called by the model: random-number generation, sampling from distributions, report printing.</td></tr>

<tr><td><strong>Report generator</strong></td><td>At the end of the run, computes the estimates from the counters (means, utilisation, distributions) and prints or plots them.</td></tr>

</table>

<h4>Organisation of the model — the flow chart</h4>

<figure class="figure-wrap">

<svg class="figure" viewBox="0 0 646 592" role="img" aria-label="Flow chart of a discrete-event simulation model: main program calls initialization, then the timing routine advances the clock, an event routine updates the state and counters and schedules new events, the loop repeats while the event list is not empty, and the report generator runs at the end">

<defs><marker id="fx8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="flow-arrow-head"/></marker></defs>

<rect class="flow-box phase1" x="92" y="20" width="456" height="42" rx="10"/>

<text class="flow-text" x="320.0" y="47.0">Main program</text>

<path class="flow-arrow" d="M320.0,62 V86" marker-end="url(#fx8)"/>

<rect class="flow-box phase1" x="92" y="86" width="456" height="64" rx="10"/>

<text class="flow-text" x="320.0" y="112.0">Initialization routine</text>

<text class="flow-label" x="320.0" y="132.0">clock = 0 &#183; state = empty &#183; counters = 0</text>

<path class="flow-arrow" d="M320.0,150 V174" marker-end="url(#fx8)"/>

<rect class="flow-box phase2" x="92" y="174" width="456" height="42" rx="10"/>

<text class="flow-text" x="320.0" y="201.0">Timing routine: smallest event time</text>

<path class="flow-arrow" d="M320.0,216 V240" marker-end="url(#fx8)"/>

<rect class="flow-box phase2" x="92" y="240" width="456" height="42" rx="10"/>

<text class="flow-text" x="320.0" y="267.0">Advance the simulation clock</text>

<path class="flow-arrow" d="M320.0,282 V306" marker-end="url(#fx8)"/>

<rect class="flow-box phase3" x="92" y="306" width="456" height="64" rx="10"/>

<text class="flow-text" x="320.0" y="332.0">Event routine i</text>

<text class="flow-label" x="320.0" y="352.0">change state &#183; update counters &#183; schedule new events</text>

<path class="flow-arrow" d="M320.0,370 V394" marker-end="url(#fx8)"/>

<rect class="flow-box phase3" x="92" y="394" width="456" height="42" rx="10"/>

<text class="flow-text" x="320.0" y="421.0">Event list empty?</text>

<path class="flow-arrow" d="M92,415 H58 V195 H92" marker-end="url(#fx8)"/>

<text class="flow-label" x="46.0" y="308.0">No</text>

<path class="flow-arrow" d="M320.0,436 V460" marker-end="url(#fx8)"/>

<text class="flow-label" x="336.0" y="452.0">Yes</text>

<rect class="flow-box phase4" x="92" y="460" width="456" height="42" rx="10"/>

<text class="flow-text" x="320.0" y="487.0">Report generator</text>

<path class="flow-arrow" d="M320.0,502 V526" marker-end="url(#fx8)"/>

<rect class="flow-box phase4" x="92" y="526" width="456" height="42" rx="10"/>

<text class="flow-text" x="320.0" y="553.0">Stop</text>

</svg>

<figcaption>Fig 8.2 — The timing routine and the event routine form the loop that is executed once per event. When the event list is empty the clock has no next event to jump to, so control leaves the loop and the report generator is called.</figcaption>

</figure>

<p><strong>Two ways to advance the clock</strong> (often asked with this question): <em>next-event time advance</em>, where the clock jumps to the smallest scheduled event time and idle periods are skipped — the method used above and by GPSS, SIMSCRIPT and Arena; and <em>fixed-increment time advance</em>, where the clock advances by a constant &#916;t and all events due in that interval are processed. The second is simpler to program but wastes time during idle periods and can process events in the wrong order unless &#916;t is small.</p>`},
  {year:"2015 F", marks:"5", repeats:3, src:["n2p50","n2p55"], q:"Draw different types of GPSS block-diagram symbols and explain with GPSS block-diagram of manufacturing shop.", occ:[{year:"2015 F", marks:"5", q:"Draw different types of GPSS block-diagram symbols and explain · with the help of GPSS block- diagram of manufacturing shop"}, {year:"2014 F", marks:"4", q:"Explain in details of GPSS block diagram symbols"}, {year:"2014 F", marks:"4", q:"Explain in details of GPSS block diagram symbols"}],
   answer:`<h4>Answer</h4>
<h4>GPSS Block Symbols</h4>
<figure class="figure-wrap">
<svg class="figure wide" viewBox="0 0 880 376" role="img" aria-label="The standard GPSS block symbols drawn side by side. GENERATE is a semicircle sitting flat on the line, TERMINATE a circle, SEIZE a rectangle with a notch cut into its left edge, RELEASE the same rectangle with the notch on its right edge, ADVANCE, QUEUE, DEPART, ENTER and LEAVE are plain rectangles, and TRANSFER is a diamond.">
<path class="fig-node pri" d="M 40,124 Q 96,28 152,124 Z"/>
<text class="fig-t" x="96" y="146">GENERATE</text>
<text class="fig-t sm" x="96" y="164">creates transactions</text>
<circle class="fig-node" cx="268" cy="100" r="24"/>
<text class="fig-t" x="268" y="146">TERMINATE</text>
<text class="fig-t sm" x="268" y="164">destroys transactions</text>
<path class="fig-node pri" d="M 384,76 L 496,76 L 496,124 L 384,124 L 400,100 Z"/>
<text class="fig-t" x="440" y="146">SEIZE</text>
<text class="fig-t sm" x="440" y="164">capture a facility</text>
<path class="fig-node sec" d="M 556,76 L 668,76 L 652,100 L 668,124 L 556,124 Z"/>
<text class="fig-t" x="612" y="146">RELEASE</text>
<text class="fig-t sm" x="612" y="164">free the facility</text>
<rect class="fig-node" x="728" y="76" width="112" height="48" rx="6"/>
<text class="fig-t" x="784" y="146">ADVANCE</text>
<text class="fig-t sm" x="784" y="164">delay (service time)</text>
<rect class="fig-node" x="40" y="272" width="112" height="48" rx="6"/>
<text class="fig-t" x="96" y="342">QUEUE</text>
<text class="fig-t sm" x="96" y="360">start timing the wait</text>
<rect class="fig-node" x="212" y="272" width="112" height="48" rx="6"/>
<text class="fig-t" x="268" y="342">DEPART</text>
<text class="fig-t sm" x="268" y="360">stop timing the wait</text>
<rect class="fig-node" x="384" y="272" width="112" height="48" rx="6"/>
<text class="fig-t" x="440" y="342">ENTER</text>
<text class="fig-t sm" x="440" y="360">enter a storage</text>
<rect class="fig-node" x="556" y="272" width="112" height="48" rx="6"/>
<text class="fig-t" x="612" y="342">LEAVE</text>
<text class="fig-t sm" x="612" y="360">leave a storage</text>
<polygon class="fig-node vio" points="784,268 832,296 784,324 736,296"/>
<text class="fig-t" x="784" y="342">TRANSFER</text>
<text class="fig-t sm" x="784" y="360">branch / route</text>
</svg>
<figcaption>Fig 8.3 — The standard GPSS block symbols. GENERATE is the <strong>semicircle sitting flat on the line</strong> (not a triangle), TERMINATE the <strong>circle</strong>, and TRANSFER the <strong>diamond</strong> — the only diamond in the set. SEIZE and RELEASE are the same rectangle with the notch on different edges: on the left for SEIZE, on the right for RELEASE. ADVANCE, QUEUE, DEPART, ENTER and LEAVE are plain rectangles and are told apart by their names, not their shape. Draw the shapes first and label each one; that alone is the first half of the marks.</figcaption>
</figure>

<table>
<tr><th>Block</th><th>Symbol</th><th>Function</th></tr>
<tr><td>GENERATE</td><td>Semicircle (flat side down)</td><td>Create transactions</td></tr>
<tr><td>TERMINATE</td><td>○ (Circle)</td><td>Destroy transactions</td></tr>
<tr><td>SEIZE</td><td>▭ (Rect with left notch)</td><td>Capture facility</td></tr>
<tr><td>RELEASE</td><td>▭ (Rect with right notch)</td><td>Free facility</td></tr>
<tr><td>ADVANCE</td><td>□ (Rectangle)</td><td>Delay time</td></tr>
<tr><td>QUEUE</td><td>□ (Rectangle)</td><td>Enter queue</td></tr>
<tr><td>DEPART</td><td>□ (Rectangle)</td><td>Leave queue</td></tr>
<tr><td>TRANSFER</td><td>◇ (Diamond)</td><td>Route/branch</td></tr>
</table>
<h4>Manufacturing Shop Model</h4>
<p>Drawn with the Fig 8.3 symbols, the two stations are two runs of the same seven-block skeleton — <em>GENERATE → QUEUE → SEIZE → DEPART → ADVANCE → RELEASE</em> — with the second run ending in TERMINATE:</p>
<figure class="figure-wrap">
<svg class="figure wide" viewBox="0 0 800 336" role="img" aria-label="GPSS block diagram of the manufacturing shop. Row one: GENERATE 8,3 creates a part, it joins the MACHQ queue, captures MACHINE, and leaves the queue. Row two: ADVANCE 6,2 machines it, RELEASE MACHINE frees the machine, it joins the INSPQ queue and captures INSPECTOR. Row three: DEPART INSPQ leaves the queue, ADVANCE 2,1 inspects it, RELEASE INSPECTOR frees the inspector, and TERMINATE 1 removes the part.">
<defs><marker id="fg8d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>
<path class="fig-node pri" d="M 20,76 Q 105,-8 190,76 Z"/>
<text class="fig-t" x="105" y="49">GENERATE</text>
<text class="fig-t mono" x="105" y="65">8,3</text>
<rect class="fig-node" x="214" y="20" width="170" height="56" rx="8"/>
<text class="fig-t" x="299" y="49">QUEUE</text>
<text class="fig-t mono" x="299" y="65">MACHQ</text>
<path class="fig-node pri" d="M 408,20 L 578,20 L 578,76 L 408,76 L 422,48 Z"/>
<text class="fig-t" x="493" y="49">SEIZE</text>
<text class="fig-t mono" x="493" y="65">MACHINE</text>
<rect class="fig-node" x="602" y="20" width="170" height="56" rx="8"/>
<text class="fig-t" x="687" y="49">DEPART</text>
<text class="fig-t mono" x="687" y="65">MACHQ</text>
<rect class="fig-node" x="20" y="140" width="170" height="56" rx="8"/>
<text class="fig-t" x="105" y="169">ADVANCE</text>
<text class="fig-t mono" x="105" y="185">6,2</text>
<path class="fig-node sec" d="M 214,140 L 384,140 L 370,168 L 384,196 L 214,196 Z"/>
<text class="fig-t" x="299" y="169">RELEASE</text>
<text class="fig-t mono" x="299" y="185">MACHINE</text>
<rect class="fig-node" x="408" y="140" width="170" height="56" rx="8"/>
<text class="fig-t" x="493" y="169">QUEUE</text>
<text class="fig-t mono" x="493" y="185">INSPQ</text>
<path class="fig-node pri" d="M 602,140 L 772,140 L 772,196 L 602,196 L 616,168 Z"/>
<text class="fig-t" x="687" y="169">SEIZE</text>
<text class="fig-t mono" x="687" y="185">INSPECTOR</text>
<rect class="fig-node" x="20" y="260" width="170" height="56" rx="8"/>
<text class="fig-t" x="105" y="289">DEPART</text>
<text class="fig-t mono" x="105" y="305">INSPQ</text>
<rect class="fig-node" x="214" y="260" width="170" height="56" rx="8"/>
<text class="fig-t" x="299" y="289">ADVANCE</text>
<text class="fig-t mono" x="299" y="305">2,1</text>
<path class="fig-node sec" d="M 408,260 L 578,260 L 564,288 L 578,316 L 408,316 Z"/>
<text class="fig-t" x="493" y="289">RELEASE</text>
<text class="fig-t mono" x="493" y="305">INSPECTOR</text>
<circle class="fig-node" cx="687" cy="288" r="38"/>
<text class="fig-t" x="687" y="289">TERMINATE</text>
<text class="fig-t mono" x="687" y="305">1</text>
<path class="fig-edge" d="M 190,48 H 214" marker-end="url(#fg8d)"/>
<path class="fig-edge" d="M 384,48 H 408" marker-end="url(#fg8d)"/>
<path class="fig-edge" d="M 578,48 H 602" marker-end="url(#fg8d)"/>
<path class="fig-edge" d="M 772,48 H 786 V 108 H 105 V 140" marker-end="url(#fg8d)"/>
<path class="fig-edge" d="M 190,168 H 214" marker-end="url(#fg8d)"/>
<path class="fig-edge" d="M 384,168 H 408" marker-end="url(#fg8d)"/>
<path class="fig-edge" d="M 578,168 H 602" marker-end="url(#fg8d)"/>
<path class="fig-edge" d="M 772,168 H 786 V 228 H 105 V 260" marker-end="url(#fg8d)"/>
<path class="fig-edge" d="M 190,288 H 214" marker-end="url(#fg8d)"/>
<path class="fig-edge" d="M 384,288 H 408" marker-end="url(#fg8d)"/>
<path class="fig-edge" d="M 578,288 H 602" marker-end="url(#fg8d)"/>
</svg>
<figcaption>Fig 8.4 — The manufacturing shop as a GPSS block diagram. Read it in three rows: the part is created and machined in the first two rows, then inspected in the second station of rows two and three. The shapes are the Fig 8.3 symbols, and the operand sits under each block's name, so the picture and the listing below it are the same model — that is what "explain with the GPSS block-diagram of the manufacturing shop" is asking for.</figcaption>
</figure>

<ol>
<li><strong>GENERATE</strong> 8,3 — Parts arrive every 8±3 minutes</li>
<li><strong>QUEUE</strong> MACHQ — Enter machine queue</li>
<li><strong>SEIZE</strong> MACHINE — Capture the machine</li>
<li><strong>DEPART</strong> MACHQ — Leave queue</li>
<li><strong>ADVANCE</strong> 6,2 — Machining takes 6±2 minutes</li>
<li><strong>RELEASE</strong> MACHINE — Free the machine</li>
<li><strong>QUEUE</strong> INSPQ — Enter inspection queue</li>
<li><strong>SEIZE</strong> INSPECTOR — Capture inspector</li>
<li><strong>DEPART</strong> INSPQ — Leave inspection queue</li>
<li><strong>ADVANCE</strong> 2,1 — Inspection takes 2±1 minutes</li>
<li><strong>RELEASE</strong> INSPECTOR — Free inspector</li>
<li><strong>TERMINATE</strong> 1 — Part exits the shop</li>
</ol>`},
  {year:"2025 M", marks:"8", repeats:1, q:"Model a discrete-event system of hospital patient flow using GPSS. Outline key control statements.",
   answer:`<h4>Answer</h4>
<h4>Hospital Patient Flow Model</h4>
<p><strong>System:</strong> Patients arrive → register → wait → see doctor → get treatment → leave</p>
<h4>GPSS Block Diagram</h4>
<figure class="figure-wrap">
<svg class="figure wide" viewBox="0 0 800 456" role="img" aria-label="GPSS block diagram of hospital patient flow. Row one: GENERATE 15,5 creates a patient, the patient joins the REGLINE queue, captures the CLERK, and leaves the queue. Row two: ADVANCE 3,1 registers the patient, RELEASE CLERK frees the clerk, the patient joins the DOCLINE queue and captures the DOCTOR. Row three: DEPART DOCLINE leaves the queue, ADVANCE 10,3 is the consultation, RELEASE DOCTOR frees the doctor, and ADVANCE 5,2 is the treatment and pharmacy time. Row four: TERMINATE 1 removes the patient.">
<defs><marker id="fg8e" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>
<path class="fig-node pri" d="M 20,76 Q 105,-8 190,76 Z"/>
<text class="fig-t" x="105" y="49">GENERATE</text>
<text class="fig-t mono" x="105" y="65">15,5</text>
<rect class="fig-node" x="214" y="20" width="170" height="56" rx="8"/>
<text class="fig-t" x="299" y="49">QUEUE</text>
<text class="fig-t mono" x="299" y="65">REGLINE</text>
<path class="fig-node pri" d="M 408,20 L 578,20 L 578,76 L 408,76 L 422,48 Z"/>
<text class="fig-t" x="493" y="49">SEIZE</text>
<text class="fig-t mono" x="493" y="65">CLERK</text>
<rect class="fig-node" x="602" y="20" width="170" height="56" rx="8"/>
<text class="fig-t" x="687" y="49">DEPART</text>
<text class="fig-t mono" x="687" y="65">REGLINE</text>
<rect class="fig-node" x="20" y="140" width="170" height="56" rx="8"/>
<text class="fig-t" x="105" y="169">ADVANCE</text>
<text class="fig-t mono" x="105" y="185">3,1</text>
<path class="fig-node sec" d="M 214,140 L 384,140 L 370,168 L 384,196 L 214,196 Z"/>
<text class="fig-t" x="299" y="169">RELEASE</text>
<text class="fig-t mono" x="299" y="185">CLERK</text>
<rect class="fig-node" x="408" y="140" width="170" height="56" rx="8"/>
<text class="fig-t" x="493" y="169">QUEUE</text>
<text class="fig-t mono" x="493" y="185">DOCLINE</text>
<path class="fig-node pri" d="M 602,140 L 772,140 L 772,196 L 602,196 L 616,168 Z"/>
<text class="fig-t" x="687" y="169">SEIZE</text>
<text class="fig-t mono" x="687" y="185">DOCTOR</text>
<rect class="fig-node" x="20" y="260" width="170" height="56" rx="8"/>
<text class="fig-t" x="105" y="289">DEPART</text>
<text class="fig-t mono" x="105" y="305">DOCLINE</text>
<rect class="fig-node" x="214" y="260" width="170" height="56" rx="8"/>
<text class="fig-t" x="299" y="289">ADVANCE</text>
<text class="fig-t mono" x="299" y="305">10,3</text>
<path class="fig-node sec" d="M 408,260 L 578,260 L 564,288 L 578,316 L 408,316 Z"/>
<text class="fig-t" x="493" y="289">RELEASE</text>
<text class="fig-t mono" x="493" y="305">DOCTOR</text>
<rect class="fig-node" x="602" y="260" width="170" height="56" rx="8"/>
<text class="fig-t" x="687" y="289">ADVANCE</text>
<text class="fig-t mono" x="687" y="305">5,2</text>
<circle class="fig-node" cx="105" cy="408" r="38"/>
<text class="fig-t" x="105" y="409">TERMINATE</text>
<text class="fig-t mono" x="105" y="425">1</text>
<path class="fig-edge" d="M 190,48 H 214" marker-end="url(#fg8e)"/>
<path class="fig-edge" d="M 384,48 H 408" marker-end="url(#fg8e)"/>
<path class="fig-edge" d="M 578,48 H 602" marker-end="url(#fg8e)"/>
<path class="fig-edge" d="M 772,48 H 786 V 108 H 105 V 140" marker-end="url(#fg8e)"/>
<path class="fig-edge" d="M 190,168 H 214" marker-end="url(#fg8e)"/>
<path class="fig-edge" d="M 384,168 H 408" marker-end="url(#fg8e)"/>
<path class="fig-edge" d="M 578,168 H 602" marker-end="url(#fg8e)"/>
<path class="fig-edge" d="M 772,168 H 786 V 228 H 105 V 260" marker-end="url(#fg8e)"/>
<path class="fig-edge" d="M 190,288 H 214" marker-end="url(#fg8e)"/>
<path class="fig-edge" d="M 384,288 H 408" marker-end="url(#fg8e)"/>
<path class="fig-edge" d="M 578,288 H 602" marker-end="url(#fg8e)"/>
<path class="fig-edge" d="M 772,288 H 786 V 348 H 105 V 380" marker-end="url(#fg8e)"/>
</svg>
<figcaption>Fig 8.5 — Hospital patient flow as a GPSS block diagram. The two service stations are the same seven-block skeleton used twice: the registration clerk (rows one and two) and the doctor (rows two and three), with the pharmacy time as a bare ADVANCE because no single server is named for it. Follow the wrap arrows at the right edge to read the rows in order.</figcaption>
</figure>

<ol>
<li><strong>GENERATE</strong> 15,5 — Patients arrive every 15±5 minutes</li>
<li><strong>QUEUE</strong> REGLINE — Enter registration queue</li>
<li><strong>SEIZE</strong> CLERK — Capture registration clerk</li>
<li><strong>DEPART</strong> REGLINE — Leave registration queue</li>
<li><strong>ADVANCE</strong> 3,1 — Registration takes 3±1 minutes</li>
<li><strong>RELEASE</strong> CLERK — Free the clerk</li>
<li><strong>QUEUE</strong> DOCLINE — Enter doctor's waiting queue</li>
<li><strong>SEIZE</strong> DOCTOR — See the doctor</li>
<li><strong>DEPART</strong> DOCLINE — Leave doctor's queue</li>
<li><strong>ADVANCE</strong> 10,3 — Consultation takes 10±3 minutes</li>
<li><strong>RELEASE</strong> DOCTOR — Free the doctor</li>
<li><strong>ADVANCE</strong> 5,2 — Treatment/pharmacy time 5±2 minutes</li>
<li><strong>TERMINATE</strong> 1 — Patient leaves hospital</li>
<li><strong>START</strong> 100 — Simulate 100 patients</li>
</ol>
<h4>Key Control Statements</h4>
<ul>
<li><strong>START n:</strong> Begin simulation, terminate after n transactions complete</li>
<li><strong>SIMULATE:</strong> Declares the program as a simulation model</li>
<li><strong>RESET:</strong> Clear statistics but continue simulation</li>
<li><strong>CLEAR:</strong> Reset entire simulation to initial conditions</li>
<li><strong>END:</strong> End of program</li>
</ul>`},
  {year:"2019 F", marks:"10", repeats:1, q:"List out the various simulation tools. Explain GPSS in brief with suitable example.", occ:[{year:"2019 F", marks:"10", q:"List out the various simulation tools. Explain GPSS in brief with suitable example"}],
   answer:`<h4>Answer</h4>
<h4>Simulation Tools</h4>
<ul>
<li><strong>Discrete-Event:</strong> GPSS, SIMSCRIPT, SLAM, Arena, Simul8</li>
<li><strong>Continuous:</strong> CSMP, CSSL-IV, ACSL, Simulink</li>
<li><strong>General-Purpose:</strong> C/C++, Java, Python, FORTRAN</li>
<li><strong>Modern Tools:</strong> AnyLogic, FlexSim, ProModel</li>
</ul>
<h4>GPSS (General Purpose Simulation System)</h4>
<p>Block-oriented language for discrete-event simulation. Transactions flow through blocks.</p>
<p><strong>Key Blocks:</strong> GENERATE (create), TERMINATE (destroy), SEIZE/RELEASE (use server), ADVANCE (delay), QUEUE/DEPART (queue tracking)</p>
<h4>Example: Bank Queue Model</h4>
<figure class="figure-wrap">
<svg class="figure wide" viewBox="0 0 800 216" role="img" aria-label="GPSS block diagram of a bank queue. Row one: GENERATE 5,2 creates a customer, the customer joins the WAIT queue, captures the TELLER, and leaves the queue. Row two: ADVANCE 4,1 is the service, RELEASE TELLER frees the teller, and TERMINATE 1 removes the customer.">
<defs><marker id="fg8f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>
<path class="fig-node pri" d="M 20,76 Q 105,-8 190,76 Z"/>
<text class="fig-t" x="105" y="49">GENERATE</text>
<text class="fig-t mono" x="105" y="65">5,2</text>
<rect class="fig-node" x="214" y="20" width="170" height="56" rx="8"/>
<text class="fig-t" x="299" y="49">QUEUE</text>
<text class="fig-t mono" x="299" y="65">WAIT</text>
<path class="fig-node pri" d="M 408,20 L 578,20 L 578,76 L 408,76 L 422,48 Z"/>
<text class="fig-t" x="493" y="49">SEIZE</text>
<text class="fig-t mono" x="493" y="65">TELLER</text>
<rect class="fig-node" x="602" y="20" width="170" height="56" rx="8"/>
<text class="fig-t" x="687" y="49">DEPART</text>
<text class="fig-t mono" x="687" y="65">WAIT</text>
<rect class="fig-node" x="20" y="140" width="170" height="56" rx="8"/>
<text class="fig-t" x="105" y="169">ADVANCE</text>
<text class="fig-t mono" x="105" y="185">4,1</text>
<path class="fig-node sec" d="M 214,140 L 384,140 L 370,168 L 384,196 L 214,196 Z"/>
<text class="fig-t" x="299" y="169">RELEASE</text>
<text class="fig-t mono" x="299" y="185">TELLER</text>
<circle class="fig-node" cx="493" cy="168" r="38"/>
<text class="fig-t" x="493" y="169">TERMINATE</text>
<text class="fig-t mono" x="493" y="185">1</text>
<path class="fig-edge" d="M 190,48 H 214" marker-end="url(#fg8f)"/>
<path class="fig-edge" d="M 384,48 H 408" marker-end="url(#fg8f)"/>
<path class="fig-edge" d="M 578,48 H 602" marker-end="url(#fg8f)"/>
<path class="fig-edge" d="M 772,48 H 786 V 108 H 105 V 140" marker-end="url(#fg8f)"/>
<path class="fig-edge" d="M 190,168 H 214" marker-end="url(#fg8f)"/>
<path class="fig-edge" d="M 384,168 H 408" marker-end="url(#fg8f)"/>
</svg>
<figcaption>Fig 8.6 — The bank-queue example as a block diagram. The seven blocks are the generic skeleton; only the two numbers (5,2 and 4,1) and the two names (WAIT, TELLER) change from model to model, which is the point to make when a question asks for "GPSS in brief with a suitable example".</figcaption>
</figure>

<ol>
<li><strong>GENERATE</strong> 5,2 — Customers arrive every 5±2 minutes</li>
<li><strong>QUEUE</strong> WAIT — Enter waiting line</li>
<li><strong>SEIZE</strong> TELLER — Capture the teller</li>
<li><strong>DEPART</strong> WAIT — Leave the queue</li>
<li><strong>ADVANCE</strong> 4,1 — Service takes 4±1 minutes</li>
<li><strong>RELEASE</strong> TELLER — Free the teller</li>
<li><strong>TERMINATE</strong> 1 — Customer departs</li>
<li><strong>START</strong> 200 — Simulate 200 customers</li>
</ol>
<p>GPSS automatically collects statistics: average queue length, maximum queue, server utilization, average wait time.</p>`},
  {year:"2015 F", marks:"5", repeats:1, q:"State some types of Simulation languages",
   answer:`<h4>Answer</h4>

<p>Simulation languages fall into two broad families: <strong>general-purpose languages</strong> (C, C++, Java, Python, FORTRAN), in which the event list, the clock and the statistics must be programmed by hand, and <strong>special-purpose simulation languages</strong>, which provide these constructs as built-in features. Only the second family is described as a "simulation language" in this syllabus.</p>

<p>Special-purpose languages are classified by the type of system they model.</p>

<h4>1. Discrete-event simulation languages</h4>

<table class="comparison-table">

<tr><th>Language</th><th>Modelling view</th><th>Notes / typical use</th></tr>

<tr><td><strong>GPSS</strong> (General Purpose Simulation System)</td><td>Process interaction, block diagram</td><td>The classic teaching language: transactions flow through blocks such as GENERATE, QUEUE, SEIZE, ADVANCE, RELEASE, TERMINATE. Automatic statistics. Best for queuing and manufacturing models.</td></tr>

<tr><td><strong>SIMSCRIPT</strong> (II.5)</td><td>Event scheduling and process interaction</td><td>FORTRAN-like, English-like statements, with entities, attributes, sets. Preamble / Main / Event-routine structure. Suits large models and experimentation with alternative policies.</td></tr>

<tr><td><strong>SIMULA</strong></td><td>Process interaction</td><td>Introduced classes and objects into programming; the ancestor of modern object-oriented languages. Used for discrete-event and simulation of computer systems.</td></tr>

<tr><td><strong>SLAM</strong></td><td>Network + event scheduling</td><td>Supports both discrete and continuous (combined) models; represents the model as a network of nodes and activities.</td></tr>

<tr><td><strong>GASP / SIMAN / Arena / Simul8 / AnyLogic</strong></td><td>Event scheduling; visual process flow</td><td>Modern descendants. Arena and Simul8 are graphical; AnyLogic supports discrete, continuous and agent-based modelling.</td></tr>

<tr><td><strong>SimPy</strong></td><td>Process interaction</td><td>A Python library — a general-purpose language extended with simulation constructs.</td></tr>

</table>

<h4>2. Continuous simulation languages (CSSLs)</h4>

<table class="comparison-table">

<tr><th>Language</th><th>Character</th><th>Notes</th></tr>

<tr><td><strong>CSSL / CSSL-IV</strong></td><td>Continuous System Simulation Language</td><td>The reference family for differential-equation models; programs have INITIAL, DYNAMIC and TERMINAL sections.</td></tr>

<tr><td><strong>CSMP</strong></td><td>Continuous System Modeling Program</td><td>Block/statement oriented; widely used for control and servo models.</td></tr>

<tr><td><strong>ACSL</strong></td><td>Advanced Continuous Simulation Language</td><td>Industrial descendant of CSSL with a large library of integration routines.</td></tr>

<tr><td><strong>DYNAMO</strong></td><td>System dynamics</td><td>Fixed-step language for level-and-rate (industrial dynamics) models.</td></tr>

<tr><td><strong>Simulink / Simnon / VisSim</strong></td><td>Graphical block diagrams</td><td>Modern equivalents: the model is drawn, the integrator is chosen from a menu.</td></tr>

</table>

<h4>3. Hybrid languages</h4>

<p><strong>SLAM, SIMSCRIPT II.5, AnyLogic and SIMULINK with Stateflow</strong> allow discrete events and continuous equations in one model, and provide the event-detection and step-control machinery that hybrid models need.</p>

<p><strong>What makes them "simulation languages":</strong> they supply (i) automatic event scheduling, (ii) built-in random-number generation and distribution sampling, (iii) entities, queues and resources as first-class objects, (iv) automatic collection of statistics, and (v) often animation. That is why a model that takes days to write in C takes hours in GPSS or Arena.</p>`},
  {year:"2014 F, 2010 F", marks:"3", repeats:1, q:"Why is simulation tool required?",
   answer:`<h4>Answer</h4>

<p>A simulation <strong>tool</strong> is a software package built specifically for modelling and running simulations. It is required because using a general-purpose language for a simulation means writing the simulation machinery yourself, and that machinery has nothing to do with the system being studied.</p>

<h4>Why a simulation tool is required</h4>

<ol>

<li><strong>It removes the need to program the simulation engine.</strong> The event list, the timing routine, the random-number generator and the statistical counters are all provided; the modeller writes only the logic of the system.</li>

<li><strong>It provides built-in random-number generation and input modelling.</strong> Uniform, exponential, normal, Erlang and empirical distributions can be sampled in one statement, and the generators can be tested and seeded — a major source of error when done by hand.</li>

<li><strong>It collects statistics automatically.</strong> Queue lengths, waiting times, utilisations and their time-averages are accumulated without any extra coding, which is exactly the output the study exists to produce.</li>

<li><strong>It gives standard model components.</strong> Servers, queues, conveyors, tanks and resources are ready-made, so the model is assembled rather than invented, and it looks like other models in the field.</li>

<li><strong>It makes the model easier to verify and validate.</strong> Standard components have standard behaviour, and animation lets the modeller <em>see</em> whether customers, transactions or levels behave as intended.</li>

<li><strong>It is far faster to develop.</strong> A model that takes days to code in C takes hours in GPSS, Arena or Simulink, so experiments can be repeated and the design space explored instead of stopping at one run.</li>

<li><strong>It handles complexity that analytical methods and hand computation cannot</strong> — non-exponential distributions, priorities, breakdowns, finite buffers and hundreds of interacting entities.</li>

<li><strong>It is cheaper and safer than experimenting on the real system.</strong> No plant time is lost, no customer is inconvenienced and no aircraft has to be crashed to find the answers.</li>

<li><strong>It supports later reuse and communication.</strong> The model, its assumptions and its documentation live in one place, and the results can be shared through animation, tables and reports.</li>

</ol>

<p><strong>The cost side, for balance:</strong> a tool imposes its own modelling view (GPSS forces process interaction, a CSSL forces differential equations), some tools are expensive or restrictive, and learning the tool is itself a project. On this course the tool used is <strong>GPSS</strong> for discrete-event models and <strong>CSMP / CSSL</strong> for continuous models.</p>`},
  {year:"2012 C", marks:"5", repeats:1, q:"Design a simulation model of any discrete system in GPSS symbols",
   answer:`<h4>Answer</h4>

<p>A single-server queuing system is the standard "design any discrete system in GPSS symbols" answer. Take a <strong>petrol pump at a filling station</strong>: cars arrive, wait in one line, are served by one pump, and leave.</p>

<h4>GPSS symbols used</h4>

<table class="comparison-table">

<tr><th>Block</th><th>Symbol</th><th>Meaning</th></tr>

<tr><td>GENERATE</td><td>Semicircle (flat side down)</td><td>Creates transactions (arrivals)</td></tr>

<tr><td>QUEUE</td><td>Rectangle, joined to SEIZE edge</td><td>Places the transaction in a named queue and starts recording queue statistics</td></tr>

<tr><td>SEIZE</td><td>Rectangle with a notch on the LEFT edge</td><td>Captures a facility; the transaction waits here if it is busy</td></tr>

<tr><td>DEPART</td><td>Rectangle, joined to RELEASE edge</td><td>Removes the transaction from the queue (stop timing the wait)</td></tr>

<tr><td>ADVANCE</td><td>Rectangle</td><td>Delays the transaction for a sampled service time</td></tr>

<tr><td>RELEASE</td><td>Rectangle with a notch on the RIGHT edge</td><td>Frees the facility</td></tr>

<tr><td>TRANSFER</td><td>Diamond</td><td>Routes the transaction, e.g. accept / reject</td></tr>

<tr><td>TERMINATE</td><td>Circle</td><td>Destroys the transaction and decrements the termination counter</td></tr>

</table>

<h4>Block diagram of the model</h4>
<figure class="figure-wrap">
<svg class="figure wide" viewBox="0 0 800 216" role="img" aria-label="GPSS block diagram of a petrol pump at a filling station. Row one: GENERATE 8,3 creates a car, the car joins the PUMPQ queue, captures the PUMP, and leaves the queue. Row two: ADVANCE 6,2 is the refuelling and payment time, RELEASE PUMP frees the pump, and TERMINATE 1 removes the car.">
<defs><marker id="fg8g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>
<path class="fig-node pri" d="M 20,76 Q 105,-8 190,76 Z"/>
<text class="fig-t" x="105" y="49">GENERATE</text>
<text class="fig-t mono" x="105" y="65">8,3</text>
<rect class="fig-node" x="214" y="20" width="170" height="56" rx="8"/>
<text class="fig-t" x="299" y="49">QUEUE</text>
<text class="fig-t mono" x="299" y="65">PUMPQ</text>
<path class="fig-node pri" d="M 408,20 L 578,20 L 578,76 L 408,76 L 422,48 Z"/>
<text class="fig-t" x="493" y="49">SEIZE</text>
<text class="fig-t mono" x="493" y="65">PUMP</text>
<rect class="fig-node" x="602" y="20" width="170" height="56" rx="8"/>
<text class="fig-t" x="687" y="49">DEPART</text>
<text class="fig-t mono" x="687" y="65">PUMPQ</text>
<rect class="fig-node" x="20" y="140" width="170" height="56" rx="8"/>
<text class="fig-t" x="105" y="169">ADVANCE</text>
<text class="fig-t mono" x="105" y="185">6,2</text>
<path class="fig-node sec" d="M 214,140 L 384,140 L 370,168 L 384,196 L 214,196 Z"/>
<text class="fig-t" x="299" y="169">RELEASE</text>
<text class="fig-t mono" x="299" y="185">PUMP</text>
<circle class="fig-node" cx="493" cy="168" r="38"/>
<text class="fig-t" x="493" y="169">TERMINATE</text>
<text class="fig-t mono" x="493" y="185">1</text>
<path class="fig-edge" d="M 190,48 H 214" marker-end="url(#fg8g)"/>
<path class="fig-edge" d="M 384,48 H 408" marker-end="url(#fg8g)"/>
<path class="fig-edge" d="M 578,48 H 602" marker-end="url(#fg8g)"/>
<path class="fig-edge" d="M 772,48 H 786 V 108 H 105 V 140" marker-end="url(#fg8g)"/>
<path class="fig-edge" d="M 190,168 H 214" marker-end="url(#fg8g)"/>
<path class="fig-edge" d="M 384,168 H 408" marker-end="url(#fg8g)"/>
</svg>
<figcaption>Fig 8.7 — The petrol pump drawn in GPSS symbols. Everything above the TERMINATE is one facility and one queue; the figure is the "any discrete system" answer in its smallest honest form, and the note that follows says which two blocks change if a second pump is added.</figcaption>
</figure>


<details class="fig-source">
<summary>Show the hand-typed block diagram this figure replaces</summary>
<div class="code-block">   &#9661;  GENERATE 8,3        ; cars arrive every 8 &#177; 3 minutes

   &#9634;  QUEUE    PUMPQ       ; join the queue at the pump

   &#9634;  SEIZE    PUMP        ; capture the pump (waits here if busy)

   &#9634;  DEPART   PUMPQ       ; leave the queue &#8594; the wait is timed

   &#9634;  ADVANCE  6,2         ; refuelling and payment take 6 &#177; 2 minutes

   &#9634;  RELEASE  PUMP        ; free the pump for the next car

&#9671;  TRANSFER ,DONE        ; (add routing here if the model has two exits)

   &#9675;  TERMINATE 1          ; the car leaves the station



   START 200             ; simulate 200 cars</div>
</details>

<ol>

<li><strong>GENERATE 8,3</strong> creates one car transaction every 8 &#177; 3 minutes (uniform). The first car enters at time 8.</li>

<li><strong>QUEUE PUMPQ</strong> and <strong>SEIZE PUMP</strong> together implement the queue discipline: a car joins the line and then tries to capture the pump. If the pump is free the capture succeeds immediately and the car passes on; if not, the transaction is held at SEIZE while the pump is busy.</li>

<li><strong>DEPART PUMPQ</strong> is placed <em>after</em> SEIZE deliberately: the car stops being counted as waiting at the instant it captures the pump, so the recorded waiting time is the true queue wait.</li>

<li><strong>ADVANCE 6,2</strong> is the service time — the model of the pump itself.</li>

<li><strong>RELEASE PUMP</strong> frees the facility, and the next car in the queue is allowed through automatically.</li>

<li><strong>TERMINATE 1</strong> destroys the car; <strong>START 200</strong> stops the run when 200 cars have terminated.</li>

</ol>

<h4>Output the run produces</h4>

<ul>

<li><strong>PUMP:</strong> utilisation (fraction of time busy), total number of entries, average time per transaction.</li>

<li><strong>PUMPQ:</strong> maximum queue length, average queue length, average waiting time, and the number of transactions that waited zero time.</li>

<li><strong>Counts:</strong> transactions created, terminated and remaining.</li>

</ul>

<p><strong>Design question the model answers:</strong> with arrivals every 8 minutes and a service time of 6 minutes, the offered load is &#961; = 6/8 = 0.75, so the pump is workable but queues will form; the simulation quantifies the average wait and tells whether a second pump is justified. If it is, the same diagram is changed in one line — <strong>SEIZE</strong> is replaced by <strong>ENTER/LEAVE</strong> on a <em>storage</em> of capacity 2, and the single facility becomes a multi-server station.</p>`},
  {year:"2011 F", marks:"10", repeats:1, q:"What do you mean by distributed lag model? Explain.", occ:[{year:"2010 C", marks:"7", q:"Explain distributed lag model"}],
   answer:`<h4>Answer</h4>
<p>A <strong>distributed lag model</strong> is a model where the output at any time depends not only on the current input but also on <strong>past inputs</strong>. The effect of an input is "distributed" over several time periods.</p>
<div class="formula-box">Y(t) = w₀X(t) + w₁X(t-1) + w₂X(t-2) + ... + wₖX(t-k) = Σᵢ₌₀ᵏ wᵢ × X(t-i)</div>
<p>where:</p>
<ul>
<li>Y(t) = output at time t</li>
<li>X(t-i) = input at time (t-i)</li>
<li>wᵢ = weight (lag coefficient) for the i-th lag</li>
<li>k = maximum lag</li>
</ul>
<h4>Applications</h4>
<ul>
<li><strong>Economics:</strong> Effect of investment on GDP takes multiple quarters to fully materialize</li>
<li><strong>Engineering:</strong> Thermal systems where temperature change lags behind heat input</li>
<li><strong>Marketing:</strong> Advertising effect on sales persists over multiple periods</li>
</ul>
<h4>Example</h4>
<p>If investment at time t affects GDP at t, t+1, and t+2 with weights 0.5, 0.3, 0.2:</p>
<p>GDP(t) = 0.5×Investment(t) + 0.3×Investment(t-1) + 0.2×Investment(t-2)</p>
<p>The total effect of one unit of investment = 0.5+0.3+0.2 = 1.0 (spread over 3 periods).</p>`},
  {year:"2011 C", marks:"2", repeats:1, src:["n2p57"], q:"Show the GPSS block diagram to represent soap quality testing system",
   answer:`<h4>Answer</h4>

<p>In a soap quality-testing system each manufactured bar of soap is taken from the production line, tested for weight, hardness and lather, and either accepted or rejected. The model is a single-server inspection station with two exits.</p>

<figure class="figure-wrap">
<svg class="figure wide" viewBox="0 0 800 352" role="img" aria-label="GPSS block diagram of a soap quality-testing system. Row one: GENERATE 30,10 creates a soap bar, the bar joins the TESTQ queue, captures the TESTER, and leaves the queue. Row two: ADVANCE 12,3 is the testing time, RELEASE TESTER frees the tester, and TRANSFER 0.10,,REJECT is the diamond that splits the flow. The fall-through exit goes down to TERMINATE 1 for accepted bars, and the REJECT exit goes right and down to TERMINATE 2 for rejected bars.">
<defs><marker id="fg8h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fig-head pri"/></marker></defs>
<path class="fig-node pri" d="M 20,76 Q 105,-8 190,76 Z"/>
<text class="fig-t" x="105" y="49">GENERATE</text>
<text class="fig-t mono" x="105" y="65">30,10</text>
<rect class="fig-node" x="214" y="20" width="170" height="56" rx="8"/>
<text class="fig-t" x="299" y="49">QUEUE</text>
<text class="fig-t mono" x="299" y="65">TESTQ</text>
<path class="fig-node pri" d="M 408,20 L 578,20 L 578,76 L 408,76 L 422,48 Z"/>
<text class="fig-t" x="493" y="49">SEIZE</text>
<text class="fig-t mono" x="493" y="65">TESTER</text>
<rect class="fig-node" x="602" y="20" width="170" height="56" rx="8"/>
<text class="fig-t" x="687" y="49">DEPART</text>
<text class="fig-t mono" x="687" y="65">TESTQ</text>
<rect class="fig-node" x="20" y="140" width="170" height="56" rx="8"/>
<text class="fig-t" x="105" y="169">ADVANCE</text>
<text class="fig-t mono" x="105" y="185">12,3</text>
<path class="fig-node sec" d="M 214,140 L 384,140 L 370,168 L 384,196 L 214,196 Z"/>
<text class="fig-t" x="299" y="169">RELEASE</text>
<text class="fig-t mono" x="299" y="185">TESTER</text>
<polygon class="fig-node vio" points="493,122 578,168 493,214 408,168"/>
<text class="fig-t" x="493" y="169">TRANSFER</text>
<text class="fig-t mono" x="493" y="185">0.10,,REJECT</text>
<circle class="fig-node" cx="493" cy="288" r="38"/>
<text class="fig-t" x="493" y="289">TERMINATE</text>
<text class="fig-t mono" x="493" y="305">1</text>
<circle class="fig-node" cx="687" cy="288" r="38"/>
<text class="fig-t" x="687" y="289">TERMINATE</text>
<text class="fig-t mono" x="687" y="305">2</text>
<text class="fig-t sm" x="493" y="340">90 % fall through &#8594; accepted</text>
<text class="fig-t sm" x="687" y="340">10 % branch &#8594; rejected</text>
<path class="fig-edge" d="M 190,48 H 214" marker-end="url(#fg8h)"/>
<path class="fig-edge" d="M 384,48 H 408" marker-end="url(#fg8h)"/>
<path class="fig-edge" d="M 578,48 H 602" marker-end="url(#fg8h)"/>
<path class="fig-edge" d="M 772,48 H 786 V 108 H 105 V 140" marker-end="url(#fg8h)"/>
<path class="fig-edge" d="M 190,168 H 214" marker-end="url(#fg8h)"/>
<path class="fig-edge" d="M 384,168 H 408" marker-end="url(#fg8h)"/>
<path class="fig-edge" d="M 493,214 V 250" marker-end="url(#fg8h)"/>
<path class="fig-edge acc" d="M 578,168 H 687 V 250" marker-end="url(#fg8h)"/>
<text class="fig-t sm acc start" x="698" y="215">REJECT</text>
</svg>
<figcaption>Fig 8.8 — Soap quality testing in GPSS symbols. The one new shape compared with Fig 8.7 is the <strong>TRANSFER diamond</strong>, and it is the only block in these models with two exits: the fall-through to <strong>TERMINATE 1</strong> and the labelled branch to <strong>TERMINATE 2</strong>. The operand is the <em>rejected</em> fraction, so <strong>0.10</strong> sends 10 % of the bars to REJECT and lets the 90 % good ones fall through — the same convention as the §8.2 worked model, which writes that split as <code>TRANSFER 0.1,ACC,REJ</code>. Mark both exits and write the branch target on the diagram, because an unlabelled branch is where the marks are lost.</figcaption>
</figure>
<details class="fig-source">
<summary>Show the hand-typed block diagram this figure replaces</summary>
<div class="code-block">   &#9661;  GENERATE 30,10        ; a soap bar arrives every 30 &#177; 10 minutes

   &#9634;  QUEUE    TESTQ        ; join the testing queue

   &#9634;  SEIZE    TESTER       ; capture the quality tester

   &#9634;  DEPART   TESTQ        ; leave the queue

   &#9634;  ADVANCE  12,3         ; testing one bar takes 12 &#177; 3 minutes

   &#9634;  RELEASE  TESTER       ; free the tester

&#9671;  TRANSFER 0.10,,REJECT    ; the operand is the rejected fraction: 10 % &#8594; REJECT

&#9675;  TERMINATE 1            ; ACCEPTED bars leave the system



REJECT&#9675;  TERMINATE 2      ; REJECTED bars leave and are counted separately



   START 500                 ; run until 500 bars have been tested</div>
</details>

<table class="comparison-table">

<tr><th>Block</th><th>Role in the soap-testing model</th></tr>

<tr><td>GENERATE 30,10</td><td>Soap bars entering the test station from the production line</td></tr>

<tr><td>QUEUE / DEPART TESTQ</td><td>Queue statistics for bars waiting to be tested, and their waiting time</td></tr>

<tr><td>SEIZE / RELEASE TESTER</td><td>The single quality tester acting as a facility</td></tr>

<tr><td>ADVANCE 12,3</td><td>Inspection time of one bar</td></tr>

<tr><td>TRANSFER 0.10,,REJECT</td><td>Splits the flow randomly: the first operand is the <em>rejected</em> fraction, so 10 % are routed to the REJECT label and the other 90 % fall through to be accepted</td></tr>

<tr><td>TERMINATE 1 / TERMINATE 2</td><td>Two exit counters, so accepted and rejected bars are reported separately</td></tr>

</table>

<p><strong>Statements to write with the diagram:</strong> <strong>START 500</strong> (terminate the run after 500 bars), <strong>RESET</strong> (clear statistics and continue), <strong>CLEAR</strong> (reset the whole simulation to its initial state), <strong>SIMULATE</strong> (the model is a simulation program) and <strong>END</strong> (end of the source file). The two TERMINATE blocks together give the acceptance and rejection rates directly from the run output — which is the quality measure the system exists to report.</p>`},
  {year:"2011 F", marks:"6", repeats:1, q:"Discuss SIMSCRIPT and GPSS language in brief",
   answer:`<h4>Answer</h4>

<h4>GPSS — General Purpose Simulation System</h4>

<ul>

<li><strong>Origin and nature:</strong> developed by Geoffrey Gordon at IBM, 1961; a <strong>block-oriented, process-interaction</strong> language for discrete-event simulation.</li>

<li><strong>Modelling idea:</strong> temporary entities called <strong>transactions</strong> flow through an interconnected set of <strong>blocks</strong>; permanent entities are <strong>facilities</strong> (one server) and <strong>storages</strong> (many servers).</li>

<li><strong>Program structure:</strong> a sequence of block statements — GENERATE, QUEUE, SEIZE, DEPART, ADVANCE, RELEASE, TRANSFER, TERMINATE — followed by control statements such as START, RESET, CLEAR, SIMULATE and END.</li>

<li><strong>Automatic features:</strong> event scheduling (next-event time advance), random-number generation, queue statistics, utilisation, transaction counts. The modeller writes no timing logic at all.</li>

<li><strong>Strengths:</strong> extremely quick to learn, very short models, self-documenting block diagram, ideal for queuing, manufacturing, transport and service systems.</li>

<li><strong>Limitations:</strong> the block diagram forces the process-interaction view; awkward for models that need complex logic or unusual data structures; the code-oriented versions were superseded by graphical successors (GPSS/H, GPSS World, Arena).</li>

</ul>

<h4>SIMSCRIPT — Simulation Scriptor</h4>

<ul>

<li><strong>Origin and nature:</strong> developed at RAND Corporation (Harry Markowitz and others, 1963) and later SIMSCRIPT II.5; a <strong>statement-oriented, FORTRAN-like</strong> language embodying <em>event scheduling</em> and also supporting process interaction.</li>

<li><strong>Modelling idea:</strong> the model is expressed in terms of <strong>entities</strong> with <strong>attributes</strong> and <strong>sets</strong>, and the simulation is written as a set of <strong>event routines</strong>. The language "knows" about time, so events are scheduled with statements such as "the event ARRIVAL occurs in 5 minutes".</li>

<li><strong>Program structure — three parts:</strong>

  <ol><li><strong>Preamble:</strong> all declarations — entities, attributes, sets, variables, distributions.</li><li><strong>Main program:</strong> initialization, reading of input, definition of the first events, and the call to start the simulation.</li><li><strong>Event routines:</strong> one routine per event type, each describing what happens when that event occurs and scheduling the events that follow.</li></ol></li>

<li><strong>Features:</strong> English-like free-form statements, built-in random sampling and statistical collection, list-processing for sets, and the ability to interrupt, activate and hold processes.</li>

<li><strong>Strengths:</strong> handles large, complex models, custom disciplines and flexible experimentation; a model can be changed more freely than in GPSS because it is not tied to a fixed block set.</li>

<li><strong>Limitations:</strong> much steeper learning curve than GPSS; verbose; models are longer and the block diagram of the system is no longer the program, which makes verification harder.</li>

</ul>

<h4>Comparison at a glance</h4>

<table class="comparison-table">

<tr><th>Point</th><th>GPSS</th><th>SIMSCRIPT</th></tr>

<tr><td>Orientation</td><td>Process interaction</td><td>Event scheduling (and process)</td></tr>

<tr><td>Form of program</td><td>Block diagram statements</td><td>General statements, FORTRAN-like</td></tr>

<tr><td>Structure</td><td>Blocks + control cards</td><td>Preamble / Main / Event routines</td></tr>

<tr><td>Level</td><td>High — the flow chart <em>is</em> the program</td><td>Lower — the logic is written out</td></tr>

<tr><td>Learning effort</td><td>Small</td><td>Large</td></tr>

<tr><td>Best for</td><td>Queuing, manufacturing, transport</td><td>Large models, custom policies, experimentation</td></tr>

</table>

<p><strong>Which to choose in an exam answer:</strong> GPSS when the system is naturally a flow of objects through resources and the model must be built quickly; SIMSCRIPT when the logic is unusual enough that a block diagram cannot express it.</p>`},
  {year:"2010 C", marks:"5", repeats:1, q:"CSSL (Short Note)",
   answer:`<h4>Answer</h4>
<p><strong>CSSL (Continuous System Simulation Language)</strong> is a family of languages designed for continuous system simulation using differential equations.</p>
<p><strong>Examples:</strong> CSMP (Continuous System Modeling Program), CSSL-IV, ACSL</p>
<p><strong>Program Structure:</strong></p>
<ul>
<li><strong>INITIAL Section:</strong> Set initial values, define parameters and constants</li>
<li><strong>DYNAMIC Section:</strong> Define the differential equations and system behavior. Uses INTGRL function for integration.</li>
<li><strong>TERMINAL Section:</strong> Post-simulation calculations, output results</li>
</ul>
<p><strong>Key Features:</strong></p>
<ul>
<li>Uses differential equations to describe system behavior</li>
<li>Automatic numerical integration (Euler, Runge-Kutta methods)</li>
<li>Suitable for systems like heat transfer, fluid flow, mechanical vibrations</li>
<li>Provides plotting and tabulation of results</li>
</ul>
<p><strong>Example:</strong> For dx/dt = -2x, x(0) = 10:</p>
<p>INITIAL: X = 10.0</p>
<p>DYNAMIC: XDOT = -2.0*X; X = INTGRL(10.0, XDOT)</p>
<p>TERMINAL: PRINT X</p>`},
  {year:"2010 F", marks:"10", repeats:1, q:"Explain Discrete Simulation Language. Explain SIMSCRIPT system concepts and program organization.",
   answer:`<h4>Answer</h4>
<h4>Discrete Simulation Languages</h4>
<p>Languages designed specifically for discrete-event simulation where state changes at discrete time points. They provide built-in event scheduling, entity management, and statistical collection.</p>
<p><strong>Examples:</strong> GPSS, SIMSCRIPT, SLAM II, SIMAN</p>
<h4>SIMSCRIPT</h4>
<p>An event-oriented discrete simulation language developed at RAND Corporation.</p>
<p><strong>System Concepts:</strong></p>
<ul>
<li><strong>Entities:</strong> Objects in the system
  <ul>
  <li><em>Permanent entities:</em> Exist throughout simulation (servers, machines)</li>
  <li><em>Temporary entities:</em> Created and destroyed (customers, jobs)</li>
  </ul>
</li>
<li><strong>Attributes:</strong> Properties of entities (arrival time, priority, service time)</li>
<li><strong>Sets:</strong> Collections of entities ordered by some rule (like queues — FIFO, LIFO, ranked)</li>
</ul>
<p><strong>Program Organization:</strong></p>
<table>
<tr><th>Section</th><th>Purpose</th></tr>
<tr><td><strong>Preamble</strong></td><td>Declarations — define all entities, attributes, sets, and event types. Describes system structure.</td></tr>
<tr><td><strong>Main</strong></td><td>Initialization — create permanent entities, set initial values, schedule first events, start simulation</td></tr>
<tr><td><strong>Event Routines</strong></td><td>Define processing logic for each event type. When an event occurs, its routine is called to update system state.</td></tr>
</table>
<p><strong>Advantages:</strong> English-like syntax, flexible entity management, powerful set operations, built-in statistics.</p>`},
  {year:"2010 C", marks:"2+8", repeats:1, src:["n2p58"], q:"Define state descriptor and discrete event. How do you simulate a telephone system, explain with its states", occ:[{year:"2010 C", marks:"2+8", q:"Define state descriptor and discrete event. How do you simulate a .telephone system, explain with its states"}],
   answer:`<h4>Answer</h4>

<h4>Definitions (2 marks)</h4>

<p><strong>State descriptor:</strong> the collection of all the variables that together describe the system completely at a given instant of time. If two systems have the same state descriptor value they are, for the purpose of the model, in the same condition, and the future of the model depends on the past only through the descriptor. (It is called the <em>state vector</em> or <em>system state</em> in most texts.)</p>

<p><strong>Discrete event:</strong> an instantaneous occurrence that changes the state of the system. Because it is instantaneous, no time elapses while it happens; the simulation clock jumps from one event time to the next. Typical events are an arrival, a service completion, a breakdown and a repair.</p>

<h4>Simulating a telephone system (8 marks)</h4>

<p><strong>System.</strong> A telephone exchange has <strong>N outgoing trunk lines</strong> (this is the model of a <em>lost-call</em> system, the classic Erlang loss system). Calls arrive at random, a call is connected to any free line, and a call lasts a random length of time. If <strong>all N lines are busy when a call arrives the call is lost</strong> — the caller hears the engaged tone and does not wait.</p>

<p><strong>Assumptions:</strong> arrivals are Poisson with mean rate &#955; (inter-arrival times exponential with mean 1/&#955;); call durations are exponential with mean 1/&#956; (so the offered traffic is A = &#955;/&#956; Erlangs); the lines are identical and independent; lost calls do not return.</p>

<h4>1. State descriptor of the telephone system</h4>

<div class="formula-box"><span class="fb-label">State descriptor</span>

S(t) = { t, &nbsp;n(t), &nbsp;{remaining holding time of each busy line}, &nbsp;time of the next arrival }

n(t) = number of lines busy at time t,&nbsp;&nbsp;n = 0, 1, 2, &#8230;, N</div>

<p>The essential part is <strong>n(t), the number of busy lines</strong>; the remaining holding times are needed to schedule the next completion. This is the state descriptor of a <em>birth&#8211;death process</em>: the number of busy lines can go up by one on an arrival and down by one on a completion, and cannot skip values.</p>

<h4>2. The states of the system and the transitions</h4>

<table class="comparison-table">

<tr><th>State</th><th>Meaning</th><th>Transition on an arrival</th><th>Transition on a completion</th></tr>

<tr><td>0</td><td>All N lines free, exchange idle</td><td>0 &#8594; 1 (call connected)</td><td>cannot occur</td></tr>

<tr><td>1 &#8230; N&#8722;1</td><td>Some lines busy, at least one free</td><td>n &#8594; n+1, call connected</td><td>n &#8594; n&#8722;1</td></tr>

<tr><td><strong>N</strong></td><td><strong>All lines busy — the blocking state</strong></td><td>call is <strong>blocked and lost</strong>, n stays N</td><td>N &#8594; N&#8722;1</td></tr>

</table>

<div class="formula-box"><span class="fb-label">Birth&#8211;death rates</span>

Arrival rate in state n &lt; N: &nbsp;&#955;&#8345; = &#955;&nbsp;&nbsp;&nbsp;&#183;&nbsp;&nbsp;&nbsp;Arrival rate in state N: &nbsp;&#955;&#8345; = 0 (calls are lost)

Completion rate in state n &gt; 0: &nbsp;&#956;&#8345; = n&#956;&nbsp;&nbsp;&nbsp;(&#956; = 1 / mean call duration)</div>

<h4>3. Event routines of the simulation</h4>

<div class="code-block">EVENT: ARRIVAL (a call reaches the exchange)

1. Schedule the next arrival:  ARRIVAL at  clock + sample(exponential with mean 1/&#955;)

2. If n &lt; N :                       ; a line is free

      n = n + 1                     ; connect the call

      schedule COMPLETION at clock + sample(exponential with mean 1/&#956;)

   else:                            ; blocking state

      blocked = blocked + 1         ; the call is lost, no line is taken

3. Update the area under n(t) for the utilisation statistics



EVENT: COMPLETION (a call ends, one line becomes free)

1. n = n - 1                        ; free the line

2. completed = completed + 1

3. Update the area under n(t) and the holding-time statistics</div>

<h4>4. Flow of control and collected statistics</h4>

<ol>

<li>Initialization: t = 0, n = 0, counters = 0, first ARRIVAL scheduled, the event list holds only that event.</li>

<li>Timing routine takes the smallest event time and the clock jumps to it.</li>

<li>The event routine above is executed, changing the state descriptor and scheduling the following event.</li>

<li>The loop repeats until the planned number of arrivals (or a fixed closing time) is reached, then the report generator runs.</li>

<li><strong>Statistics produced:</strong> probability that a call is blocked = blocked/total arrivals (this is the Erlang loss probability B(N, A), the quantity a telephone engineer actually wants); line utilisation = (time-average of n)/N; average number of calls in progress; and the distribution of the number of busy lines.</li>

</ol>

<div class="worked">

<div class="worked-head"><span>Illustration with a very small exchange</span><span class="meta">N = 2 lines, &#955; = 3 calls/hour, mean call 20 min</span></div>

<div class="worked-givens">

<div><span>Lines</span><b>N = 2</b></div>

<div><span>Call arrival rate</span><b>&#955; = 3 per hour</b></div>

<div><span>Mean holding time</span><b>1/&#956; = 20 min = 1/3 h</b></div>

</div>

<ol class="worked-steps">

<li><span class="worked-calc">Offered traffic A = &#955;/&#956; = 3 &#215; (1/3) = 1 Erlang</span><span class="worked-note">One Erlang means the lines are, on average, busy for one full line's worth of time.</span></li>

<li><span class="worked-calc">Erlang loss formula for N = 2, A = 1 (the theoretical check of the simulation):

B = (A&#178;/2) / (1 + A + A&#178;/2) = 0.5 / 2.5 = <strong>0.20</strong></span></li>

<li><span class="worked-calc">A simulation of 1000 calls should therefore show about 200 calls blocked and about 800 connected, with each of the two lines busy roughly (1 &#8722; 0.20)/2 &#215; 100 % &#8776; 40 % of the time — the numbers the run output is compared against.</span><span class="worked-note">This comparison is the validation of the simulation model, not part of the simulation itself.</span></li>

</ol>

<p class="worked-result">P(call blocked) &#8776; 20 % for 2 lines carrying 1 Erlang. Adding a third line lowers it to about 6 %, which is exactly the design question the model is used to answer.</p>

</div>

<p><strong>Where the model extends:</strong> if callers are made to wait instead of being lost (a queuing, not a loss, system) the state descriptor is unchanged but the ARRIVAL routine must place the call in a queue and the COMPLETION routine must serve the first waiting call; if callers <em>retry</em> after being blocked, the arrival process becomes dependent on the blocking history and the model becomes far richer.</p>

<h4>5. The same system as the class notes write it in GPSS</h4>

<p>The notes simulate the telephone exchange as a <em>waiting</em> (queuing) system rather than a lost-call one, which is the other half of the same model: a call that finds every line busy waits in a queue instead of being dropped, so the answer above describes the lost-call variant and this program the queuing variant. Note how directly the block names follow the event routines — GENERATE is the ARRIVAL routine, ADVANCE is the holding time, and TERMINATE 1 counts the calls out.</p>

<div class="code-block">GENERATE 3,1      ; calls arrive every 3 &#177; 1 time unit

QUEUE    Callque  ; joins the queue if every line is busy

SEIZE    Phoneline ; a line is seized when one is available

DEPART   Callque  ; the call leaves the queue

ADVANCE  5,2      ; call duration 5 &#177; 2 time units

RELEASE  Phoneline ; the line is released

TERMINATE 1       ; the call leaves the system</div>

<p class="page-src">The operands above are handwritten on the notes' page — <button class="page-chip" type="button" data-page="n2p58" title="Class notes, n2 p58 — telephone system GPSS program and the CSSL definition">n2 p58</button> — so check them against the page rather than against this copy.</p>`}
]
};

;
/* data/analysis.js */
// Generated by tools/import_question_bank.py — do not edit by hand.
window.ANALYSIS = {
 "total_questions": 148,
 "papers": [
  "2010 C",
  "2010 F",
  "2011 C",
  "2011 F",
  "2012 C",
  "2014 F",
  "2015 F",
  "2019 F",
  "2025 M"
 ],
 "year_distribution": {
  "2010": 35,
  "2011": 35,
  "2012": 19,
  "2014": 19,
  "2015": 21,
  "2019": 20,
  "2025": 17
 },
 "topics": [
  {
   "rank": 1,
   "topic": "GPSS (concept + block diagrams)",
   "chapter": "Ch 8",
   "times": "~12"
  },
  {
   "rank": 2,
   "topic": "Replication of Runs",
   "chapter": "Ch 7",
   "times": "~10"
  },
  {
   "rank": 3,
   "topic": "Queuing Simulation Problems (Bank/Library/Computer)",
   "chapter": "Ch 4",
   "times": "~10"
  },
  {
   "rank": 4,
   "topic": "Monte Carlo Integration / Value of π",
   "chapter": "Ch 2",
   "times": "~9"
  },
  {
   "rank": 5,
   "topic": "\"Why analyze simulation output\"",
   "chapter": "Ch 7",
   "times": "~8"
  },
  {
   "rank": 6,
   "topic": "Feedback Systems",
   "chapter": "Ch 3",
   "times": "~8"
  },
  {
   "rank": 7,
   "topic": "Linear Congruential Method (LCM)",
   "chapter": "Ch 6",
   "times": "8"
  },
  {
   "rank": 8,
   "topic": "Discrete Event Simulation",
   "chapter": "Ch 8",
   "times": "8"
  },
  {
   "rank": 9,
   "topic": "Properties / Pseudo-random numbers",
   "chapter": "Ch 6",
   "times": "8"
  },
  {
   "rank": 10,
   "topic": "Simulation tools / languages",
   "chapter": "Ch 8",
   "times": "7"
  },
  {
   "rank": 11,
   "topic": "Continuous system simulation",
   "chapter": "Ch 3",
   "times": "6"
  },
  {
   "rank": 12,
   "topic": "Differential equations in simulation",
   "chapter": "Ch 3",
   "times": "6"
  },
  {
   "rank": 13,
   "topic": "Auto-Correlation Test",
   "chapter": "Ch 6",
   "times": "5"
  },
  {
   "rank": 14,
   "topic": "Qualities of good RNG",
   "chapter": "Ch 6",
   "times": "5"
  },
  {
   "rank": 15,
   "topic": "Elimination of Initial Bias",
   "chapter": "Ch 7",
   "times": "5"
  }
 ],
 "strategy": [
  {
   "heading": "High-Risk Alert",
   "items": [
    "Chapter 5 (Verification & Validation) has 6 marks weightage but almost zero past questions. The 2025 Model Question introduces it. HIGH RISK for surprise questions"
   ]
  },
  {
   "heading": "Must-Prepare Numerical Problems (appear every year)",
   "items": [
    "Linear Congruential Method — random number generation",
    "Monte Carlo integration / Value of π",
    "Queuing simulation (bank / computer facility / library)",
    "Auto-Correlation test",
    "Chi-Square test"
   ]
  },
  {
   "heading": "Must-Prepare Theory Topics (appear every year)",
   "items": [
    "Replication of Runs + Why analyze simulation output",
    "GPSS block diagrams and examples",
    "Discrete Event Simulation + Clock advancing approaches",
    "Feedback Systems",
    "Steps / Phases in Simulation Study",
    "Properties of Pseudo-random numbers + Qualities of good RNG"
   ]
  },
  {
   "heading": "Popular Short Note Topics",
   "items": [
    "Markov Chain (4 times)",
    "Feedback System (4 times)",
    "Poker Test (2 times)",
    "Elimination of Internal Bias (1 time)",
    "Kendall's Notation (1 time)",
    "Chi-Square Test (1 time)",
    "CSSL (1 time)",
    "GPSS (1 time)"
   ]
  }
 ],
 "chapters": {
  "1": {
   "title": "Concept of Simulation",
   "weight": 8,
   "questions": 21
  },
  "2": {
   "title": "Monte Carlo Method",
   "weight": 6,
   "questions": 13
  },
  "3": {
   "title": "Simulation of Continuous Systems",
   "weight": 6,
   "questions": 23
  },
  "4": {
   "title": "Queuing System",
   "weight": 6,
   "questions": 11
  },
  "5": {
   "title": "Verification & Validation of Simulation Models",
   "weight": 6,
   "questions": 1
  },
  "6": {
   "title": "Random Number MOST IMPORTANT",
   "weight": 12,
   "questions": 36
  },
  "7": {
   "title": "Analysis of Simulation Output",
   "weight": 6,
   "questions": 20
  },
  "8": {
   "title": "Simulation Language",
   "weight": 10,
   "questions": 23
  }
 }
};

;
/* data/note_pages.js */
/* Generated by tools/build_note_pages.py from data/note_pages.json - do not edit.
   One entry per cited note page: f is the web-sized scan, t is what the page
   backs, p is the label shown on the chip. */
window.NOTE_PAGES = {
  "n1p13": { f: "assets/notes/n1p13.jpg", t: "Steps of a simulation study — the twelve-step flowchart (Fig 1.1)", p: "n1 p13" },
  "n1p20": { f: "assets/notes/n1p20.jpg", t: "Water-reservoir ODE example, dh/dt = (Qin - Qout)/A", p: "n1 p20" },
  "n1p21": { f: "assets/notes/n1p21.jpg", t: "Pure pursuit problem — assumptions and the 10-unit firing range", p: "n1 p21" },
  "n1p22": { f: "assets/notes/n1p22.jpg", t: "Pure pursuit formulation — cos t carries x, sin t carries y", p: "n1 p22" },
  "n1p23": { f: "assets/notes/n1p23.jpg", t: "Pure pursuit pseudocode and the worked step table", p: "n1 p23" },
  "n1p24": { f: "assets/notes/n1p24.jpg", t: "Analog vs digital vs hybrid compared side by side", p: "n1 p24" },
  "n1p25": { f: "assets/notes/n1p25.jpg", t: "Analog computer components — integrator, summer, scale, inverter", p: "n1 p25" },
  "n1p26": { f: "assets/notes/n1p26.jpg", t: "Automobile suspension and the liver (thyroxine) compartment model", p: "n1 p26" },
  "n1p29": { f: "assets/notes/n1p29.jpg", t: "Feedback systems — positive and negative loops, OPAM terminals", p: "n1 p29" },
  "n1p32": { f: "assets/notes/n1p32.jpg", t: "Queuing system opens — elements, calling population, the queueing figure", p: "n1 p32" },
  "n1p33": { f: "assets/notes/n1p33.jpg", t: "Arrival and service mechanism, FIFO/LIFO, mu and P0", p: "n1 p33" },
  "n1p39": { f: "assets/notes/n1p39.jpg", t: "Manual simulation — the 8-customer bank trace opens", p: "n1 p39" },
  "n1p40": { f: "assets/notes/n1p40.jpg", t: "8-customer bank trace continued — wait times row by row", p: "n1 p40" },
  "n1p41": { f: "assets/notes/n1p41.jpg", t: "8-customer bank results and the 15-customer library problem", p: "n1 p41" },
  "n1p42": { f: "assets/notes/n1p42.jpg", t: "15-customer library trace and its totals", p: "n1 p42" },
  "n1p43": { f: "assets/notes/n1p43.jpg", t: "Library results and the 30-day computer-facility problem", p: "n1 p43" },
  "n1p44": { f: "assets/notes/n1p44.jpg", t: "30-day facility — distributions and random-number intervals", p: "n1 p44" },
  "n1p45": { f: "assets/notes/n1p45.jpg", t: "30-day facility results and the machine-failure case", p: "n1 p45" },
  "n1p48": { f: "assets/notes/n1p48.jpg", t: "Verification and validation — real system vs model", p: "n1 p48" },
  "n1p49": { f: "assets/notes/n1p49.jpg", t: "Validation considerations and the model-building steps", p: "n1 p49" },
  "n1p50": { f: "assets/notes/n1p50.jpg", t: "Verification / validation / calibration and the three-level triangle", p: "n1 p50" },
  "n2p02": { f: "assets/notes/n2p02.jpg", t: "Random number table — how it is arranged and used", p: "n2 p2" },
  "n2p05": { f: "assets/notes/n2p05.jpg", t: "Multiplicative congruential method — X(n+1) = aX(n) mod m", p: "n2 p5" },
  "n2p06": { f: "assets/notes/n2p06.jpg", t: "Mid-square method — pad the square to 2n digits", p: "n2 p6" },
  "n2p10": { f: "assets/notes/n2p10.jpg", t: "Combined linear congruential method — two generators added", p: "n2 p10" },
  "n2p20": { f: "assets/notes/n2p20.jpg", t: "Chi-square test — the 50 numbers and the O/E ledger", p: "n2 p20" },
  "n2p21": { f: "assets/notes/n2p21.jpg", t: "Run test — the N = 40 sequence", p: "n2 p21" },
  "n2p22": { f: "assets/notes/n2p22.jpg", t: "Run test — the run count and the Z0 result", p: "n2 p22" },
  "n2p23": { f: "assets/notes/n2p23.jpg", t: "Auto-correlation — the lag-m test at m = 5", p: "n2 p23" },
  "n2p28": { f: "assets/notes/n2p28.jpg", t: "Poker test — 1000 three-digit numbers, three categories", p: "n2 p28" },
  "n2p30": { f: "assets/notes/n2p30.jpg", t: "Kolmogorov-Smirnov test — the one-sample table", p: "n2 p30" },
  "n2p33": { f: "assets/notes/n2p33.jpg", t: "Analysis of simulation output opens — estimation and intervals", p: "n2 p33" },
  "n2p35": { f: "assets/notes/n2p35.jpg", t: "Variance, IID and the central limit theorem for run means", p: "n2 p35" },
  "n2p36": { f: "assets/notes/n2p36.jpg", t: "Run statistics and the replication method", p: "n2 p36" },
  "n2p37": { f: "assets/notes/n2p37.jpg", t: "Initial bias, then the Monte Carlo method's significance", p: "n2 p37" },
  "n2p45": { f: "assets/notes/n2p45.jpg", t: "The coin-toss game problem, verbatim", p: "n2 p45" },
  "n2p50": { f: "assets/notes/n2p50.jpg", t: "GPSS block symbols and what each instructs", p: "n2 p50" },
  "n2p52": { f: "assets/notes/n2p52.jpg", t: "The first worked GPSS model — GENERATE / ADVANCE / TERMINATE", p: "n2 p52" },
  "n2p55": { f: "assets/notes/n2p55.jpg", t: "The manufacturing-shop GPSS model and its block diagram", p: "n2 p55" },
  "n2p57": { f: "assets/notes/n2p57.jpg", t: "Soap quality testing — the two-exit TRANSFER program", p: "n2 p57" },
  "n2p58": { f: "assets/notes/n2p58.jpg", t: "Telephone system GPSS program and the CSSL definition", p: "n2 p58" }
};

;
/* custom-theme.js */
/* The one reading mode that is not precomputed: the reader's own.

   The other eight modes are finished palettes. This file derives a ninth from
   two colours the reader picks - an accent and a surface - and it has to produce
   the SAME 39-token contract the hand-written modes declare, because the
   stylesheet cannot tell the difference: every rule in foundation.css reads
   var(--pri-bg), var(--t2), var(--brd) and never a literal.

   THE HARD PART IS NOT THE COLOURS, IT IS THE GUARANTEE. A reader can pick
   white-on-white, or a saturated mid-grey, or the exact hue of the "success"
   callout for their accent. All of those are valid inputs and none of them may
   produce an unreadable page. So nothing here is a lookup or a fixed offset:
   every colour that carries meaning is SOLVED - walked along its own hue until
   it clears the contrast it has to clear, with a margin - and the walk always
   terminates on a value that cannot fail (pure black for ink on paper, pure
   white for ink on ink).

   Two rules hold the meaning of the notes together while the palette changes:

     1. The reader's accent drives the BRAND layer (--pri*), all seven surfaces,
        all three inks, the rules, the table head and the shadows. That is most
        of what a reader recognises as "their" theme.
     2. The four SEMANTIC roles do not move: green is still success, ochre still
        caution, brick still danger, plum still "commonly asked". Only their
        lightness is solved, so they sit correctly on the reader's surface. If a
        reader's accent lands on one of those hues it is nudged off it, because
        a green brand accent beside a green success callout reads as two
        successes.

   The output is the token set WITH the leading `--` stripped, keyed the way
   tools/check_themes.py parses it, plus `kind` (light or dark, decided by the
   surface) and `meta` (the browser chrome colour, which is --bg).

   Loaded as a plain script in <head> - before the boot script, because the
   reader's stored custom palette has to be on <html> before the first style
   resolution, exactly like the stored mode id. Also loadable in node via
   `vm` for tools/test_custom_theme.js, which is what proves the guarantee over
   a grid of awkward inputs rather than the three a human would try by hand. */
(function(){
'use strict';

/* ---------------------------------------------------------------- maths ---- */

function hex2rgb(hex){
  var h=String(hex||'').trim().replace(/^#/,'');
  if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
  if(!/^[0-9a-fA-F]{6}$/.test(h))return null;
  return {r:parseInt(h.slice(0,2),16),g:parseInt(h.slice(2,4),16),b:parseInt(h.slice(4,6),16)};
}
function rgb2hex(c){
  var f=function(v){v=Math.max(0,Math.min(255,Math.round(v)));return (v<16?'0':'')+v.toString(16);};
  return '#'+f(c.r)+f(c.g)+f(c.b);
}
/* rgb with alpha, for the two shadows and the dark stripe - the same shapes the
   hand-written modes use, so a derived mode is not a special case in the CSS. */
function rgba(c,a){
  var f=function(v){return Math.max(0,Math.min(255,Math.round(v)));};
  return 'rgba('+f(c.r)+', '+f(c.g)+', '+f(c.b)+', '+a+')';
}
function rgb2hsl(c){
  var r=c.r/255,g=c.g/255,b=c.b/255;
  var max=Math.max(r,g,b),min=Math.min(r,g,b);
  var l=(max+min)/2,h=0,s=0;
  if(max!==min){
    var d=max-min;
    s=l>0.5?d/(2-max-min):d/(max+min);
    if(max===r)h=((g-b)/d+(g<b?6:0));
    else if(max===g)h=(b-r)/d+2;
    else h=(r-g)/d+4;
    h*=60;
  }
  return {h:h,s:s,l:l};
}
function hsl2rgb(o){
  var h=((o.h%360)+360)%360/360,s=Math.max(0,Math.min(1,o.s)),l=Math.max(0,Math.min(1,o.l));
  function hue(p,q,t){
    if(t<0)t+=1;if(t>1)t-=1;
    if(t<1/6)return p+(q-p)*6*t;
    if(t<1/2)return q;
    if(t<2/3)return p+(q-p)*(2/3-t)*6;
    return p;
  }
  if(s===0)return {r:l*255,g:l*255,b:l*255};
  var q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;
  return {r:hue(p,q,h+1/3)*255,g:hue(p,q,h)*255,b:hue(p,q,h-1/3)*255};
}
/* W3C relative luminance, the same numbers tools/check_themes.py computes, so a
   palette this file accepts cannot then fail the gate. */
function lum(hex){
  var c=hex2rgb(hex);
  if(!c)return null;
  var f=function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};
  return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);
}
function ratio(a,b){
  var la=lum(a),lb=lum(b);
  if(la===null||lb===null)return null;
  var hi=Math.max(la,lb),lo=Math.min(la,lb);
  return (hi+0.05)/(lo+0.05);
}
/* Compound a colour at alpha over a surface - the hairline and stripe tokens are
   rgba in the dark modes, and a contrast check has to see the painted colour. */
function over(fg,alpha,bgHex){
  var f=hex2rgb(fg),b=hex2rgb(bgHex);
  return rgb2hex({r:f.r*alpha+b.r*(1-alpha),g:f.g*alpha+b.g*(1-alpha),b:f.b*alpha+b.b*(1-alpha)});
}
function mix(aHex,bHex,t){
  var a=hex2rgb(aHex),b=hex2rgb(bHex);
  return rgb2hex({r:a.r+(b.r-a.r)*t,g:a.g+(b.g-a.g)*t,b:a.b+(b.b-a.b)*t});
}
function at(h,s,l){ return rgb2hex(hsl2rgb({h:h,s:s,l:l})); }
function clamp(v,lo,hi){ return v<lo?lo:(v>hi?hi:v); }
/* Saturation with a floor - EXCEPT at exactly zero, which is not "almost none",
   it is "this colour has no hue". Flooring a zero up is how a grey accent became
   a muted rose: the hue of a neutral is reported as 0, and 0 is red. */
function sat(s,floor){ return s<=0?0:clamp(s,floor,0.95); }
/* The distance between two hues in degrees, the short way round. */
function hueGap(a,b){ var d=Math.abs(a-b)%360; return d>180?360-d:d; }

/* THE SOLVER. Walk lightness in small steps from `from` toward `to` and stop at
   the first value that satisfies `test`. `to` is always chosen so that it cannot
   fail - pure black for dark ink, pure white for light ink, pure black for a
   fill that carries white text - so a reader cannot hand this a surface that
   has no answer. The fallback at the end is therefore unreachable, and exists so
   the function is total rather than so it is used.

   0.004 is roughly the smallest lightness step that is visible in an sRGB
   palette; anything finer spends time to produce the same hex. */
function solve(h,s,from,to,test){
  var dir=to>from?1:-1, l=from, guard=0;
  while(guard++<600){
    var hex=at(h,s,l);
    if(test(hex))return hex;
    if(dir>0?l>=to:l<=to)break;
    l=clamp(l+dir*0.004,0,1);
  }
  return at(h,s,to);
}

/* ------------------------------------------------------- the reader's two ---- */

var DEFAULT_ACCENT='#4f5bd5';
var DEFAULT_SURFACE='#f6f5f2';

/* The four semantic roles, and the brand. Hue is the meaning and the reader
   cannot move it; saturation is a starting point the solver may darken. */
var ROLES=[
  {key:'pri',hue:null,sat:0.62},
  {key:'sec',hue:148,sat:0.34},
  {key:'acc',hue:38, sat:0.62},
  {key:'dan',hue:6,  sat:0.54},
  {key:'vio',hue:288,sat:0.30}
];
/* THE ACCENT IS THE READER'S, AND THAT IS A PROMISE.

   A first version of this file rotated the brand hue clear of any semantic hue
   it came within 30 degrees of, and it was wrong in the way that matters most:
   a reader who picked crimson #c2185b - 336 degrees, about 30 from the danger
   brick - watched their accent come out BLUE, because the search looked for a
   fully free hue and found one 90 degrees away. The feature appeared broken.

   So the rule is now the narrowest one that still holds the contract together:
   two roles may not be the SAME colour, and nothing else is touched. Under 10
   degrees apart is not "a similar colour", it is the same colour twice, which is
   what makes a brand green indistinguishable from a success green; at 14 degrees
   of nudge they are still plainly the same family and no longer equal. Anything
   further apart than 10 is left exactly as the reader set it, and
   tools/test_custom_theme.js asserts that hue preservation directly. */
var SEMANTIC_TOLERANCE=10, SEMANTIC_NUDGE=14;

/* Surfaces, as offsets in HSL lightness from the page. Signed the same way in
   both kinds - positive is lighter - so the table reads as one ladder. "Cards
   are lighter than the page, the sidebar is darker" is true in both a paper
   theme and a lamp theme; only the base moves. */
var LIGHT_LADDER={ 'bg-card':0.055,'bg-side':-0.045,'bg-side-h':-0.085,
                   'bg-side-a':-0.130,'bg-input':-0.040,'bg-code':-0.028,
                   'stripe':0.020,'th-bg':-0.045 };
var DARK_LADDER ={ 'bg-card':0.036,'bg-side':-0.028,'bg-side-h':-0.010,
                   'bg-side-a':0.030,'bg-input':0.030,'bg-code':0.022,
                   'stripe':-0.014,'th-bg':0.036 };

/* The page is clamped into a band per kind. Not to overrule the reader: a page
   at L 0.55 is neither a paper theme nor a lamp theme, and the ladder, the inks
   and the tints all need one or the other. The HUE and most of the SATURATION
   survive, which is what a reader is actually choosing. */
var LIGHT_PAGE=[0.90,0.97], LIGHT_SAT=0.34;
var DARK_PAGE =[0.020,0.070], DARK_SAT=0.42;

function derive(accentHex,surfaceHex){
  var accent=hex2rgb(accentHex)||hex2rgb(DEFAULT_ACCENT);
  var surface=hex2rgb(surfaceHex)||hex2rgb(DEFAULT_SURFACE);

  /* 1. the kind, from the surface the reader picked ---------------------- */
  var kind=lum(rgb2hex(surface))>=0.20?'light':'dark';
  var light=kind==='light';

  /* 2. the page, and the ladder of surfaces around it -------------------- */
  var sHSL=rgb2hsl(surface);
  var band=light?LIGHT_PAGE:DARK_PAGE;
  var pageL=clamp(sHSL.l,band[0],band[1]);
  var pageS=clamp(sHSL.s,0,light?LIGHT_SAT:DARK_SAT);
  var pageH=sHSL.h;
  var t={};
  t.bg=at(pageH,pageS,pageL);

  var ladder=light?LIGHT_LADDER:DARK_LADDER;
  Object.keys(ladder).forEach(function(name){
    /* Cards sit further from the page than the rest, and lose saturation: a
       tinted card on a tinted page reads as a print error, not as a card. */
    var satScale=name==='bg-card'?0.5:1;
    /* The dark stripes are translucent white, matching all four hand-written
       dark modes - a solid grey stripe on a dark page looks like a seam. */
    if(name==='stripe'&&!light){ t.stripe=rgba({r:255,g:255,b:255},0.022); return; }
    t[name]=at(pageH,pageS*satScale,clamp(pageL+ladder[name],0,1));
  });
  /* 3. the five roles: fill, tint, border -------------------------------- */
  var accentHSL=rgb2hsl(accent);
  /* A GREY ACCENT IS NOT A RED ONE. rgb2hsl gives a neutral colour hue 0, and
     hue 0 is red - so clamping the saturation up from 0 turned #828282 into a
     muted rose the reader never asked for. Below this chroma the brand layer is
     kept neutral instead: the chrome goes grey, and the four semantic roles keep
     their own hues, so the page reads as a neutral theme with coloured callouts
     rather than as somebody else's palette. */
  var NEUTRAL=0.06;
  var priHue=accentHSL.h, priSat=accentHSL.s<NEUTRAL?0:sat(accentHSL.s,0.15);
  ROLES.forEach(function(role){
    if(role.key==='pri'){ role._h=priHue; role._s=priSat; }
    else{ role._h=role.hue; role._s=role.sat; }
  });
  /* Break a tie with a semantic role, and only a tie: see SEMANTIC_TOLERANCE.
     Both directions are scored and the roomier one wins, so a brand hue that is
     sitting on the success green moves away from it rather than into the
     caution ochre. */
  var semantic=ROLES.filter(function(r){ return r.key!=='pri'; });
  var roomiest=function(h){ return Math.min.apply(null,semantic.map(function(r){ return hueGap(h,r._h); })); };
  if(priSat>0&&roomiest(priHue)<SEMANTIC_TOLERANCE){
    var dirs=[priHue+SEMANTIC_NUDGE,priHue-SEMANTIC_NUDGE].map(function(c){
      return ((c%360)+360)%360;
    });
    dirs.sort(function(a,b){ return roomiest(b)-roomiest(a); });
    ROLES[0]._h=dirs[0];
  }

  var tintL=light?clamp(pageL-0.055,0.74,0.97):clamp(pageL+0.050,0.03,0.20);
  var bdL  =light?clamp(pageL-0.090,0.66,0.94):clamp(pageL+0.085,0.05,0.26);
  /* Every surface an ink or a label can land on, collected as we build them, so
     the solver below tests against what the stylesheet will actually paint
     instead of against a hand-copied list that can drift. */
  var inkSurfaces=['bg','bg-card','bg-side'];
  var labelTests;

  ROLES.forEach(function(role){
    var h=role._h, s=role._s;
    /* The tint is the same hue, pulled toward the page: it has to read as a
       tinted band, not as a second card. */
    var tintSat=s<=0?0:(light?clamp(s*0.55,0.10,0.40):clamp(s*0.50,0.12,0.42));
    t[role.key+'-bg']=at(h,tintSat,tintL);
    t[role.key+'-bd']=at(h,s<=0?0:clamp(s*0.6,0.10,0.45),bdL);
    inkSurfaces.push(role.key+'-bg');
    /* The FILL carries hardcoded white text - quiz option letters, the +10 XP
       chip, "Mark done". Solved, never offset: the ochre role is the one that
       fails this by eye, and it failed for real in Lamp at 3.24:1.

       THE WALK STARTS AT THE COLOUR THE READER PICKED, not at a fixed lightness.
       Starting low and walking down would darken every accent to the same navy-
       ish fill and throw away the thing they chose; starting at the accent's own
       lightness and darkening only as far as white text requires keeps a vivid
       accent vivid, and still lands a pale one (yellow, lime) deep enough to
       carry white. The four semantic roles have no such colour to preserve, so
       they start where the hand-written modes sit: 0.40 on paper, 0.34 on ink. */
    /* The saturation floor is low on purpose: a reader who picks a near-grey
       accent wants a near-grey accent, and 0.30 turned #808080 into a colour
       they did not choose. 0.15 keeps white-on-fill solvable without inventing
       chroma that was not there. */
    var fillFrom=role.key==='pri'?clamp(accentHSL.l,0.30,0.62):(light?0.40:0.34);
    t[role.key]=solve(h,sat(s,0.15),fillFrom,0,function(hex){
      return ratio('#ffffff',hex)>=4.75;
    });
    role._hue=h;
  });

  /* 4. the inks, solved against EVERY surface they can land on ------------ */
  var dir=light?-1:1;                      /* light mode darkens, dark lightens */
  var from=light?0.42:0.62, to=light?0:1;
  function inkTargets(min){
    return function(hex){
      for(var i=0;i<inkSurfaces.length;i++){
        var r=ratio(hex,t[inkSurfaces[i]]);
        if(r===null||r<min)return false;
      }
      return true;
    };
  }
  /* Three inks, three jobs, three margins. 11 and 8 rather than 4.5 because
     these are the values a reader spends the most time in, and headroom is what
     keeps a 15px footnote from being the thing AT the limit. */
  t.t1=solve(pageH,clamp(pageS,0,0.30),from,to,inkTargets(11));
  t.t2=solve(pageH,clamp(pageS,0,0.30),light?0.60:0.74,to,inkTargets(8));
  t.t3=solve(pageH,clamp(pageS,0,0.24),light?0.78:0.86,to,inkTargets(4.8));

  /* 5. the accent label, solved against the page, a card AND its own tint --- */
  ROLES.forEach(function(role){
    var h=role._hue,s=role._s;
    t[role.key+'-l']=solve(h,sat(s,0.18),light?0.50:0.60,to,function(hex){
      return ratio(hex,t.bg)>=4.7&&ratio(hex,t['bg-card'])>=4.7
          &&ratio(hex,t[role.key+'-bg'])>=4.7;
    });
  });
  /* The formula box is --pri-l on --bg-code, and bg-code is a ladder surface the
     pri-l walk above did not know about. One extra pass, on the same hue. */
  t['pri-l']=solve(ROLES[0]._hue,sat(ROLES[0]._s,0.18),light?0.50:0.60,to,function(hex){
    return ratio(hex,t.bg)>=4.7&&ratio(hex,t['bg-card'])>=4.7
        &&ratio(hex,t['pri-bg'])>=4.7&&ratio(hex,t['bg-code'])>=4.7;
  });

  /* 6. structure: rules, the figure stroke, the table head --------------- */
  /* A hairline only has to be visible as a line - 1.15:1 for the card border,
     1.05:1 for the rule inside a table - and a fixed offset looks right on
     paper and vanishes on ink: a 0.05 lightness step near L 0.02 is a ratio of
     1.04, which is why the first version of this file failed on every dark
     surface in the grid. Solved instead, walking away from the page only as far
     as the ratio requires, so the rule stays a hairline on a light theme and
     becomes a visible one on a dark theme - which is what the four hand-written
     dark modes do too. */
  function structure(min,surfaces){
    return function(hex){
      for(var i=0;i<surfaces.length;i++){
        var r=ratio(hex,t[surfaces[i]]);
        if(r===null||r<min)return false;
      }
      return true;
    };
  }
  t.brd=solve(pageH,clamp(pageS,0,0.30),clamp(pageL+(light?-0.050:0.050),0,1),to,
              structure(1.22,['bg','bg-card','bg-side']));
  t['brd-l']=solve(pageH,clamp(pageS,0,0.24),clamp(pageL+(light?-0.020:0.020),0,1),to,
                   structure(1.09,['bg-card']));
  /* fig-line is CONTENT, not decoration - WCAG 1.4.11 wants 3:1 - so it is
     solved rather than offset, and solved against both surfaces it is drawn on. */
  t['fig-line']=solve(pageH,0.06,light?0.55:0.55,light?0:1,function(hex){
    var a=ratio(hex,t['bg-card']),b=ratio(hex,t.bg);
    return a!==null&&b!==null&&a>=3.2&&b>=3.2;
  });
  t['th-c']=solve(pageH,clamp(pageS,0,0.24),light?0.40:0.70,to,function(hex){
    return ratio(hex,t['th-bg'])>=5;
  });

  /* 7. elevation and grain ---------------------------------------------- */
  /* Shadows are tinted with the page's own hue, never flat black: a neutral
     shadow under a warm page reads as dirt. */
  var shadowHue=hex2rgb(t.t1);
  t.sh   ='0 1px 2px '+rgba(shadowHue,light?0.06:0.16);
  t['sh-md']='0 12px 32px '+rgba(shadowHue,light?0.12:0.30);
  t.grain=light?0.022:0.010;

  t.kind=kind;
  t.meta=t.bg;
  /* The five swatches the picker shows on this tile - the derived palette's own
     colours, so the tile reads the way the hand-written ones do. */
  t.strip=[t.bg,t['bg-side'],t['pri-bg'],t.pri,t.t1];
  return t;
}

/* The token names the stylesheet requires, in the order tokens.css declares
   them. tools/test_custom_theme.js fails if `derive` ever returns fewer. */
var TOKENS=['bg','bg-card','bg-side','bg-side-h','bg-side-a','bg-input','bg-code',
  'pri','pri-l','pri-bg','pri-bd','sec','sec-l','sec-bg','sec-bd',
  'acc','acc-l','acc-bg','acc-bd','dan','dan-l','dan-bg','dan-bd',
  'vio','vio-l','vio-bg','vio-bd','t1','t2','t3','brd','brd-l','fig-line',
  'sh','sh-md','th-bg','th-c','stripe','grain'];

/* Where the custom palette is remembered. Kept here rather than in app.js so the
   boot script and the picker cannot disagree about the key.

   The namespace is read from window.COURSE **at call time, not at load time**.
   That matters: this file is bundled after the course file, but the bundle is one
   parse unit and the browser hoists nothing of the sort we need, so reading it
   once at module scope would be reading it at a moment a reorder could change.
   Reading it per call costs nothing and cannot be got wrong.

   It has to match the literal in each entry page's boot script, which cannot see
   window.COURSE - that script runs in <head>, before any course file. So the two
   are tied together by tools/test_custom_theme.js, which reads the id out of
   dcc-site/course.js and the key out of the boot script and fails if they
   disagree. */
function ns(){ return (typeof window!=='undefined'&&window.COURSE&&window.COURSE.id)||'sm'; }
function keyOf(what){ return ns()+'-'+what; }
var STORE_ACCENT='accent', STORE_SURFACE='surface', STORE_CACHE='custom-palette';

/* WHY THE PALETTE IS CACHED, AND NOT JUST THE TWO COLOURS.

   The boot script in each entry page runs during parse, in <head>, and it has to
   have the reader's palette on <html> before the first style resolution - that is
   the whole reason it exists rather than living in app.js (see the long note
   there). But this file is BUNDLED: build_deploy folds every <script src> into a
   deferred site.js, so at boot time `window.CustomTheme` does not exist yet and
   the derivation cannot be run.

   So the derivation runs once, when the reader picks, and the RESULT is stored:
   a flat list of [property, value] pairs that the boot script can apply with a
   three-line loop and no knowledge of how it was computed. Anything else - a
   dark palette derived on a light seed, say - would flash the seed palette on
   every single page load.

   The cache is validated on read: the version, and both colours, have to still
   match what is stored, and every token has to be present. A cache that fails
   any of those is ignored rather than trusted, and the reader gets the seed
   palette from tokens.css - which is valid by construction, and which
   tools/test_custom_theme.js proves is a palette derive() would itself produce.
   Bump VERSION whenever `derive` changes what it returns. */
var VERSION=1;

/* Put a derived palette on <html> as INLINE custom properties. Inline beats
   every selector, so these win over [data-theme="custom"] in tokens.css - which
   is exactly the point: that block is the fallback for a reader who has never
   opened the picker, and this is the reader's own. */
function apply(t,el){
  el=el||document.documentElement;
  TOKENS.forEach(function(name){ el.style.setProperty('--'+name,t[name]); });
  el.style.setProperty('--stripe',t.stripe);
  return t;
}
/* And take them off again. Without this, switching from Custom to Lamp leaves
   the derived surfaces inline on <html>, where no stylesheet can override them
   and every other mode renders in the reader's old palette. */
function clear(el){
  el=el||document.documentElement;
  TOKENS.forEach(function(name){ el.style.removeProperty('--'+name); });
  return el;
}
function stored(){
  try{
    return {accent:localStorage.getItem(keyOf(STORE_ACCENT))||DEFAULT_ACCENT,
            surface:localStorage.getItem(keyOf(STORE_SURFACE))||DEFAULT_SURFACE};
  }catch(e){ return {accent:DEFAULT_ACCENT,surface:DEFAULT_SURFACE}; }
}
function remember(accent,surface,palette){
  try{
    localStorage.setItem(keyOf(STORE_ACCENT),accent);
    localStorage.setItem(keyOf(STORE_SURFACE),surface);
    if(palette)localStorage.setItem(keyOf(STORE_CACHE),JSON.stringify(pack(palette,accent,surface)));
  }catch(e){}
}
/* The cache record: what it is, what it was made from, and the list of
   properties the boot script paints. */
function pack(t,accent,surface){
  var out=t.kind+'|'+(t.bg||'');
  return {v:VERSION,a:accent,s:surface,kind:t.kind,bg:t.bg,strip:t.strip,
          pairs:TOKENS.map(function(n){ return ['--'+n,t[n]]; })};
}
/* Read it back, or null. Never throws and never returns a partial palette: the
   boot script has no way to report a problem, so the only honest answer to
   "something is off" is the fallback block. */
function cached(){
  try{
    var c=JSON.parse(localStorage.getItem(keyOf(STORE_CACHE))||'null');
    if(!c||c.v!==VERSION||!c.pairs||c.pairs.length!==TOKENS.length)return null;
    if(c.a!==(localStorage.getItem(keyOf(STORE_ACCENT))||DEFAULT_ACCENT))return null;
    if(c.s!==(localStorage.getItem(keyOf(STORE_SURFACE))||DEFAULT_SURFACE))return null;
    for(var i=0;i<c.pairs.length;i++)if(!c.pairs[i][1])return null;
    return c;
  }catch(e){ return null; }
}
/* What a *reader* asked for, as opposed to what the cache happens to hold: the
   two colours, their palette, and the cache record. */
function current(){
  var s=stored(), t=derive(s.accent,s.surface);
  return {accent:s.accent,surface:s.surface,palette:t,record:pack(t,s.accent,s.surface)};
}

/* ------------------------------------------------------- the link codec ----

   The appearance has two halves that are stored per device: the mode id, the
   width, and - for Custom - the reader's two colours. There is no account and
   no server to sync them through, and a static site has no other place to put
   them, so the transport is the URL: three short parameters, `t`, `w` and `c`.

     ?t=custom&w=full&c=4f5bd5,f6f5f2      - the reader's own palette
     ?t=eveningmix&w=comfort               - one of the eight

   What that buys, exactly: `Sync` in the picker copies a link, the reader opens
   it once on the other device, and the appearance is applied there and then
   PERSISTED locally - so the link is a courier, not a live connection. Both
   devices agree from then on because each remembers what it was told, and each
   stays free to diverge without dragging the other with it. A real two-way sync
   needs a backend, and this site deliberately has none.

   THIS IS THE ONLY COPY OF THE FORMAT. app.js builds the link from here, and the
   boot script in each entry page - which cannot see this file, because it runs
   during parse and this is bundled into a deferred site.js - parses it with a
   small inline copy. tools/test_custom_theme.js reads both boot scripts and
   fails if the three parameter names in them drift from PARAMS here, because a
   typo in that copy would be silent: the page would simply keep the mode it
   already had. */
var PARAMS={theme:'t',width:'w',colours:'c'};

/* Read the appearance out of a `location.search`. Never throws, never returns a
   half-applied state: anything that does not parse cleanly comes back null and
   the device keeps what it had. Colours are normalised through hex2rgb/rgb2hex,
   so `#AB12CD`, `ab12cd` and `#ABC` all land on the same value and a link that
   has been through a chat app's URL mangling still works. */
function readLink(search){
  var out={theme:null,width:null,accent:null,surface:null};
  var q=String(search||'').replace(/^\?/,'');
  if(!q)return out;
  var seen={};
  q.split('&').forEach(function(pair){
    if(!pair)return;
    var i=pair.indexOf('=');
    try{
      var k=decodeURIComponent(i<0?pair:pair.slice(0,i));
      seen[k]=decodeURIComponent(i<0?'':pair.slice(i+1));
    }catch(e){}
  });
  if(seen[PARAMS.width]==='full'||seen[PARAMS.width]==='comfort')out.width=seen[PARAMS.width];
  if(seen[PARAMS.theme])out.theme=seen[PARAMS.theme];
  var c=String(seen[PARAMS.colours]||'').split(',');
  if(c.length===2){
    var a=hex2rgb(c[0]),s=hex2rgb(c[1]);
    if(a&&s){ out.accent=rgb2hex(a); out.surface=rgb2hex(s); }
  }
  /* Two colours with no mode named can only mean Custom. Without this the link
     would carry a palette that nothing had been told to display - the mode would
     stay Lamp and the colours would sit in storage, unused. */
  if(out.accent&&!out.theme)out.theme='custom';
  return out;
}

/* The query string for an appearance. `theme`/`width` are passed through
   unprefixed rather than validated against a list of ids, because the list of
   ids lives in app.js and in the boot scripts and this file may not guess: a
   caller that names a mode the stylesheet does not have is a bug the tests
   catch, and silently dropping it here would hide it. Colours are only carried
   for Custom - the eight shipped modes do not have any. */
function link(o){
  o=o||{};
  var parts=[];
  if(o.theme)parts.push(PARAMS.theme+'='+encodeURIComponent(o.theme));
  if(o.width)parts.push(PARAMS.width+'='+encodeURIComponent(o.width));
  var a=hex2rgb(o.accent),s=hex2rgb(o.surface);
  if(o.theme==='custom'&&a&&s)
    parts.push(PARAMS.colours+'='+rgb2hex(a).slice(1)+','+rgb2hex(s).slice(1));
  return parts.length?'?'+parts.join('&'):'';
}

window.CustomTheme={derive:derive,apply:apply,clear:clear,stored:stored,cached:cached,
  current:current,remember:remember,pack:pack,ns:ns,keyOf:keyOf,TOKENS:TOKENS,VERSION:VERSION,
  PARAMS:PARAMS,readLink:readLink,link:link,
  /* The tie-break rule, exported so the test asserts the real numbers rather
     than a copy of them. */
  TOLERANCE:SEMANTIC_TOLERANCE,NUDGE:SEMANTIC_NUDGE,
  DEFAULT_ACCENT:DEFAULT_ACCENT,DEFAULT_SURFACE:DEFAULT_SURFACE,
  /* The palette a reader gets before they have chosen anything. tokens.css
     declares it as [data-theme="custom"], and test_custom_theme.js asserts the
     two agree - so the fallback can never be a palette this file would not
     itself produce. */
  seed:function(){ return derive(DEFAULT_ACCENT,DEFAULT_SURFACE); }};
})();

;
/* engine.js */
/* The app's pure logic — how a paper is assembled, how it is marked, how a quiz
   is scored, which entries a search term matches.

   No DOM, no localStorage, no state of its own: every function takes the data it
   needs and returns a value. app.js renders; this file decides. That split is
   what lets tools/test_engine.js pin these contracts in node, which matters
   because the marking bug (the breakdown bars divided by the syllabus weight
   while the score divided by the paper's total) was invisible to every check the
   project had and only ever found by eye.

   Loaded as a plain script before app.js; exposes `window.SM`. */
(function(){
'use strict';

/* This file is the pure logic for whichever course is on screen. `window.COURSE`
   is declared by the entry page before this script runs: index.html leaves it
   undefined (Simulation, the defaults below), and dcc-site/index.html defines
   its own. Every number that is really a fact about the syllabus therefore
   comes from there rather than being written into the logic.

   The defaults are the Simulation syllabus, so a page that does not set
   `window.COURSE` behaves exactly as it always did. */
const COURSE=(typeof window!=='undefined'&&window.COURSE)||{};

/* The syllabus weights, and the paper total as their sum — never a separate
   literal, so the header, the score and the breakdown cannot drift apart. */
const EXAM_WEIGHTS=COURSE.examWeights||[8,6,6,6,6,12,6,10];
const EXAM_TOTAL=EXAM_WEIGHTS.reduce((a,b)=>a+b,0);
const SEARCH_LIMIT=14;
/* The chapters this course has. Nine units are nine units; nothing else in here
   should have to know the number. */
const CHAPTER_COUNT=COURSE.chapterCount||8;

/* "2+8" -> 10. A card with no parseable marks is worth 2, which is the smallest
   mark a past question has ever carried. */
function marksOf(s){
  const m=String(s||'').match(/\d+/g);
  if(!m)return 2;
  const v=m.reduce((a,b)=>a+ +b,0);
  return v>0?v:2;
}
function stripTags(s){
  return String(s||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
}

/* Every subset of a chapter's answered questions that stays under cap, so the
   allocator can choose between several mark totals for each chapter. */
function chapterOptions(pool,cap){
  const dp=new Map();dp.set(0,[]);
  for(const it of pool){
    for(const [s,cb] of [...dp]){
      const ns=s+it.marks;
      if(ns<=cap&&!dp.has(ns))dp.set(ns,cb.concat([it]));
    }
  }
  return [...dp.entries()];
}

/* Assemble a paper that totals exactly `total` marks.

   Each chapter prefers its own syllabus weight, but a chapter whose pool cannot
   hit that weight exactly (Ch 2, 4, 5 and 7 have no combination adding to 6) may
   take a slightly larger or smaller set instead. A global dynamic program then
   picks one option per chapter so that the paper still comes to `total` with the
   smallest possible deviation from the published weights.

   `shuffle` is injected so the same paper can be rebuilt in a test. */
function buildPaper(chapters,opts){
  const o=opts||{},weights=o.weights||EXAM_WEIGHTS,total=o.total||EXAM_TOTAL;
  const mix=o.shuffle||(a=>a);
  const perCh={};
  for(let n=1;n<=weights.length;n++){
    const c=chapters[n];
    if(!c){perCh[n]=[[0,[]]];continue}
    const pool=mix((c.past||[]).filter(q=>q.answer)
      .map(q=>({ch:n,q,marks:marksOf(q.marks),repeats:q.repeats||1})));
    perCh[n]=chapterOptions(pool,weights[n-1]+5);
  }
  // State = total marks so far -> the lowest-deviation set of chapter picks
  // reaching that total. Comparing deviation (not just first-found) is what
  // lets the allocator keep every chapter close to its own weight.
  let states=new Map([[0,{dev:0,picks:[]}]]);
  for(let n=1;n<=weights.length;n++){
    const weight=weights[n-1],next=new Map();
    for(const [tot,st] of states){
      for(const [sum,combo] of perCh[n]){
        const nt=tot+sum;
        if(nt>total)continue;
        const dev=st.dev+Math.abs(sum-weight);
        const cur=next.get(nt);
        if(!cur||dev<cur.dev)next.set(nt,{dev,picks:st.picks.concat([{ch:n,sum,combo}])});
      }
    }
    if(next.size)states=next;
  }
  let best=null,bestScore=Infinity;
  for(const [tot,st] of states){
    const score=Math.abs(total-tot)*10+st.dev;
    if(score<bestScore){bestScore=score;best=st.picks}
  }
  const items=[];
  (best||[]).forEach(p=>p.combo.forEach(x=>items.push(x)));
  return items;
}

/* Mark a paper. `marked` maps an item index to true/false.

   `byChapter` reports, per chapter, the marks this paper actually set — that is
   the denominator a bar must use. Dividing by the syllabus weight instead makes
   a perfectly answered chapter read "5/6 marks" and the bars stop summing to the
   total in the header. */
function paperScore(items,marked){
  const mk=marked||{};
  const byChapter=[],seen={};
  let score=0,markedCount=0,total=0;
  items.forEach((it,idx)=>{
    total+=it.marks;
    if(mk[idx]){score+=it.marks;markedCount++}
    seen[it.ch]=(seen[it.ch]||0)+it.marks;
  });
  Object.keys(seen).map(Number).sort((a,b)=>a-b).forEach(ch=>{
    byChapter.push({ch,avail:seen[ch],got:items.reduce(
      (a,i,idx)=>a+(i.ch===ch&&mk[idx]?i.marks:0),0)});
  });
  return {score,total,markedCount,byChapter};
}

/* Score a quiz. `answers` maps a question index to the chosen option; an absent
   or null entry is unanswered and counts against nothing but still sits in the
   denominator, which is how the chapter badge has always read. */
function quizScore(quiz,answers){
  const a=answers||{},list=quiz||[];
  let answered=0,correct=0;
  list.forEach((q,i)=>{
    if(a[i]==null)return;
    answered++;
    if(a[i]===q.answer)correct++;
  });
  const total=list.length;
  return {total,answered,wrong:answered-correct,correct,
          pct:total?Math.round(correct/total*100):0};
}

/* The searchable corpus: every note section, quiz question and past question.
   `titles` is the per-chapter title, indexed by chapter number - 1. */
function buildIndex(chapters,titles){
  const idx=[];
  for(let n=1;n<=CHAPTER_COUNT;n++){
    const c=chapters[n];if(!c)continue;
    const title=(titles&&titles[n-1])||('Chapter '+n);
    String(c.learn||'').split(/(?=<h[23]>)/).forEach(p=>{
      const h=p.match(/<h[23]>([^<]*)<\/h[23]>/);
      const body=stripTags(p);if(body.length<40)return;
      idx.push({ch:n,type:'note',title:h?h[1]:title,snip:body.slice(0,170),key:(h?h[1]:title)});
    });
    (c.quiz||[]).forEach(q=>idx.push({ch:n,type:'quiz',title:q.q,
      snip:stripTags(q.explanation).slice(0,150),key:q.q.slice(0,45)}));
    (c.past||[]).forEach(q=>idx.push({ch:n,type:'past',title:q.q,
      snip:(q.year||'')+' · '+(q.marks||'')+' marks'+(q.answer?' · model answer':' · practice question')
        +((q.occ||[]).length>1?' · also asked in '+(q.occ||[]).map(o=>o.year).join(', '):''),
      key:q.q.slice(0,45)}));
  }
  return idx;
}

/* Rank the index against a term. A hit in the title outranks a hit in the
   snippet; terms shorter than two characters match nothing, so a keystroke
   cannot open the panel with half the site in it. */
function search(index,term){
  const t=String(term||'').trim().toLowerCase();
  if(t.length<2)return[];
  const words=t.split(/\s+/),scored=[];
  (index||[]).forEach(e=>{
    const title=String(e.title||'').toLowerCase();
    const hay=title+' '+String(e.snip||'').toLowerCase();
    let s=0;
    words.forEach(w=>{if(hay.includes(w))s+=title.includes(w)?3:1});
    if(s>0)scored.push([s,e]);
  });
  scored.sort((a,b)=>b[0]-a[0]);
  return scored.slice(0,SEARCH_LIMIT).map(x=>x[1]);
}

/* The location, small enough to live in the URL hash. A view has to be
   addressable for the study flow to work: bookmark the question you keep
   getting wrong, send a friend the chapter you are both revising, come back on
   a phone and land on the same box you left.

     #/ch/4          chapter 4, Learn
     #/ch/4/quiz     chapter 4, Quiz
     #/analysis      the Analysis tab
     #/exam          the mock exam
     #/q/6-2         chapter 6, Past Questions, question #2 open

   parseRoute returns null for anything it does not recognise, so a mangled or
   hand-edited link falls back to the default view instead of throwing. The
   interesting decision is that an unknown tab is calmly treated as Learn while
   an unknown chapter is refused - a wrong tab still shows you a real page, a
   wrong chapter would show you nothing. */
const TABS=COURSE.tabs||['learn','quiz','past','analysis','exam'];
const CHAPTERS=CHAPTER_COUNT;
function parseRoute(hash){
  const raw=String(hash==null?'':hash).replace(/^#\/?/,'').trim();
  if(!raw)return null;
  let parts;
  try{parts=raw.split('/').filter(Boolean).map(decodeURIComponent)}
  catch(e){return null}
  const [head,arg,sub]=parts;
  if(head==='analysis')return {tab:'analysis',ch:null,q:null};
  /* A course without a mock exam (DCC has none yet) must not answer to
     `#/exam`; falling through to the default view is better than routing to a
     panel that does not exist. */
  if(head==='exam'&&TABS.indexOf('exam')>=0)return {tab:'exam',ch:null,q:null};
  if(head==='q'&&arg){
    const m=/^(\d+)-(\d+)$/.exec(arg);
    if(!m)return null;
    const ch=+m[1],q=+m[2];
    if(!(ch>=1&&ch<=CHAPTERS)||q<0)return null;
    return {tab:'past',ch,q};
  }
  if(head==='ch'&&arg){
    const ch=+arg;
    if(!(ch>=1&&ch<=CHAPTERS))return null;
    const tab=TABS.indexOf(sub)>=0?sub:'learn';
    return {tab,ch,q:null};
  }
  return null;
}
/* formatRoute is the inverse, so a route survives a round trip through the
   address bar - the property the contract test pins down. */
function formatRoute(route){
  const r=route||{};
  if(r.ch!=null&&r.q!=null&&r.q>=0)return '#/q/'+r.ch+'-'+r.q;
  if(r.tab==='analysis')return '#/analysis';
  if(r.tab==='exam'&&TABS.indexOf('exam')>=0)return '#/exam';
  const ch=r.ch||1;
  const tab=TABS.indexOf(r.tab)>=0?r.tab:'learn';
  return tab==='learn'?'#/ch/'+ch:'#/ch/'+ch+'/'+tab;
}

/* Exported: the constants the UI prints, and the behaviours the contract test
   and app.js actually call. stripTags and chapterOptions stay private - nothing
   outside this file reads them. */
window.SM={EXAM_WEIGHTS,EXAM_TOTAL,SEARCH_LIMIT,marksOf,TABS,
           buildPaper,paperScore,quizScore,buildIndex,search,
           parseRoute,formatRoute};
})();

;
/* modules/progress.js */
/* Owns the user's progress — the app's one piece of persisted state
   (localStorage '<course>-progress'), plus the XP/streak bookkeeping, the stats
   readout and export/import/reset.

   Everything else reads it through state() and changes it through
   state() + save(), so this file remains the only place that creates,
   persists or clears it. Registers `window.SMApp.Progress`. */
(function(){
'use strict';
const App=window.SMApp=window.SMApp||{};
/* The record is namespaced per course: the same origin can hold a Simulation
   record and a DCC one, and neither can overwrite the other. */
const NS=(window.COURSE&&window.COURSE.id)||'sm';
const KEY=NS+'-progress';
/* The XP bar is full when every chapter has been read, so both the target and
   the "n/m chapters" readout follow the course rather than the literal 8. */
const N=((window.COURSE&&window.COURSE.meta)||new Array(8)).length || 8;
let progress=JSON.parse(localStorage.getItem(KEY)||'{}');
if(!progress.xp)progress={xp:0,done:{},quizzes:0,totalQ:0,correctQ:0,streak:0,lastDay:''};

function state(){return progress}
function save(){localStorage.setItem(KEY,JSON.stringify(progress))}
function updateStreak(){
  const today=new Date().toDateString();
  if(progress.lastDay!==today){
    const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);
    if(progress.lastDay===yesterday.toDateString())progress.streak++;
    else if(progress.lastDay!==today)progress.streak=1;
    progress.lastDay=today;save();
  }
}
updateStreak();
function updateStats(){
  const doneCount=Object.keys(progress.done).length;
  const pct=progress.totalQ>0?Math.round(progress.correctQ/progress.totalQ*100):0;
  document.getElementById('xpVal').textContent=progress.xp+' XP';
  document.getElementById('xpFill').style.width=Math.min(progress.xp/(N*100)*100,100)+'%';
  document.getElementById('statChap').textContent=doneCount+'/'+N;
  document.getElementById('statQuiz').textContent=progress.quizzes;
  document.getElementById('statPct').textContent=pct+'%';
  document.getElementById('streakBadge').textContent=progress.streak;
  const xpBar=document.getElementById('xpBar');
  if(xpBar)xpBar.setAttribute('aria-valuenow',String(doneCount));
  document.querySelectorAll('.nav-item').forEach(el=>{
    const ci=el.dataset.ch;
    if(progress.done[ci])el.classList.add('done');else el.classList.remove('done');
    el.classList.toggle('progress',!progress.done[ci]&&!!(progress.seen||{})[ci]);
  });
  App.Shell.updateTabBadges();
}
function exportProgress(){
  const data={exported:new Date().toISOString(),progress,version:1};
  const blob=new Blob([JSON.stringify(data,null,1)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='simulation-progress-'+new Date().toISOString().slice(0,10)+'.json';
  document.body.appendChild(a);a.click();a.remove();
  App.Shell.toast(App.Shell.icon('download')+' Progress exported');
}
function importProgress(mode){
  const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';
  inp.onchange=()=>{
    const f=inp.files&&inp.files[0];if(!f)return;
    const r=new FileReader();
    r.onload=()=>{
      try{
        const d=JSON.parse(r.result);const inc=d.progress||d;
        if(!inc||typeof inc!=='object')throw new Error('bad file');
        progress=(mode==='merge')?Object.assign({},progress,inc,{done:Object.assign({},progress.done,inc.done||{}),chapterQuiz:Object.assign({},progress.chapterQuiz,inc.chapterQuiz||{})}):inc;
        if(!progress.xp)progress={xp:0,done:{},quizzes:0,totalQ:0,correctQ:0,streak:0,lastDay:''};
        save();App.Shell.buildNav();updateStats();App.Shell.renderAnalysis();App.Shell.toast(App.Shell.icon('upload')+' Progress imported');
      }catch(err){App.Shell.toast(App.Shell.icon('alert')+' That file could not be read')}
    };
    r.readAsText(f);
  };
  inp.click();
}
function resetProgress(){
  if(!confirm('Reset all progress — XP, completed chapters, quiz scores and streak? This cannot be undone.'))return;
  localStorage.removeItem(KEY);localStorage.removeItem(NS+'-theme');location.reload();
}
App.Progress={state,save,updateStats,exportProgress,importProgress,resetProgress};
})();

;
/* modules/search.js */
/* Owns global search: the built index, the current hit list, the input wiring
   and jumping to a result. The matching itself lives in engine.js (SM.search);
   this module owns the panel and its keyboard. Registers `window.SMApp.Search`. */
(function(){
'use strict';
const App=window.SMApp=window.SMApp||{},SM=window.SM;
let IDX=[],SEARCH_HITS=[];
function build(){
  IDX=SM.buildIndex(App.Shell.chapters(),App.Shell.meta.map(m=>m.t));
}
function run(term){return SM.search(IDX,term)}
/* The panel is a real listbox: every hit is a `role="option"` with an id, the
   input is the combobox that owns it, and `aria-activedescendant` points at the
   arrow-key selection so a screen reader reads the option you are on. The count
   goes to a polite live region - a list of results appearing silently is the
   usual failure mode of an autocomplete. */
function wire(){
  const inp=document.getElementById('searchIn'),res=document.getElementById('searchRes'),live=document.getElementById('searchLive');
  let sel=-1;
  const optId=i=>'sr-opt-'+i;
  const announce=msg=>{if(live)live.textContent=msg};
  const close=()=>{
    res.classList.remove('show');sel=-1;
    inp.setAttribute('aria-expanded','false');
    inp.removeAttribute('aria-activedescendant');
  };
  const syncActive=()=>{
    if(sel<0){inp.removeAttribute('aria-activedescendant');return}
    inp.setAttribute('aria-activedescendant',optId(sel));
    // Keep the highlighted hit on screen: an arrow-key selection below the fold
    // would otherwise be invisible.
    const el=document.getElementById(optId(sel));
    if(el&&el.scrollIntoView)el.scrollIntoView({block:'nearest'});
  };
  const draw=()=>{
    if(!SEARCH_HITS.length){
      res.innerHTML='<div class="sr-empty" role="option" aria-disabled="true">No matches. Try "chi-square", "GPSS", "Markov", "auto-correlation".</div>';
      res.classList.add('show');
      inp.setAttribute('aria-expanded','true');
      inp.removeAttribute('aria-activedescendant');
      announce('No results for '+inp.value.trim());
      return;
    }
    res.innerHTML=SEARCH_HITS.map((e,i)=>'<div class="sr-item'+(i===sel?' sel':'')+'" id="'+optId(i)+'" role="option" aria-selected="'+(i===sel?'true':'false')+'" data-i="'+i+'"><span class="sr-tag">'+(e.type==='note'?'Notes':e.type==='quiz'?'Quiz':'Past Q')+'</span>'+App.Shell.esc(e.title)+'<div class="sr-meta">Ch '+e.ch+' · '+App.Shell.esc(e.snip)+'</div></div>').join('');
    res.classList.add('show');
    inp.setAttribute('aria-expanded','true');
    syncActive();
    announce(SEARCH_HITS.length+' result'+(SEARCH_HITS.length===1?'':'s')+' for '+inp.value.trim());
  };
  inp.addEventListener('input',()=>{SEARCH_HITS=run(inp.value);sel=-1;if(inp.value.trim().length<2){close();announce('');return}draw()});
  inp.addEventListener('keydown',ev=>{
    if(ev.key==='Escape'){close();inp.blur();return}
    if(ev.key==='ArrowDown'){ev.preventDefault();sel=Math.min(sel+1,SEARCH_HITS.length-1);draw();return}
    if(ev.key==='ArrowUp'){ev.preventDefault();sel=Math.max(sel-1,0);draw();return}
    if(ev.key==='Home'&&res.classList.contains('show')){ev.preventDefault();sel=0;draw();return}
    if(ev.key==='End'&&res.classList.contains('show')){ev.preventDefault();sel=SEARCH_HITS.length-1;draw();return}
    if(ev.key==='Enter'&&SEARCH_HITS.length){ev.preventDefault();gotoResult(sel<0?0:sel)}
  });
  res.addEventListener('click',ev=>{const it=ev.target.closest('.sr-item');if(it)gotoResult(+it.dataset.i)});
  document.addEventListener('click',ev=>{if(!ev.target.closest('.search-wrap'))close()});
  document.addEventListener('keydown',ev=>{
    // '/' is a plain shortcut: leave the browser's own chords (Cmd+/, Ctrl+/) alone.
    if(ev.key==='/'&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey&&document.activeElement!==inp&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)){ev.preventDefault();inp.focus();inp.select()}
  });
}
function gotoResult(i){
  const e=SEARCH_HITS[i];if(!e)return;
  // One navigation through the shell's router, so a jump from search also
  // updates the address bar (and Back returns to the chapter, not the letter you
  // typed) instead of pushing two history entries.
  App.Shell.go({ch:e.ch,tab:e.type==='note'?'learn':e.type});
  const res=document.getElementById('searchRes'),inp=document.getElementById('searchIn');
  res.classList.remove('show');
  if(inp){inp.setAttribute('aria-expanded','false');inp.removeAttribute('aria-activedescendant')}
  setTimeout(()=>{
    const panel=document.getElementById(e.type==='note'?'panel-learn':(e.type==='quiz'?'panel-quiz':'panel-past'));
    const sel=e.type==='note'?'h2,h3':(e.type==='quiz'?'.quiz-card':'.pq-card');
    const key=e.key.replace(/\s+/g,' ').trim().slice(0,40).toLowerCase();
    const nodes=[...panel.querySelectorAll(sel)];
    const hit=nodes.find(n=>n.textContent.replace(/\s+/g,' ').trim().toLowerCase().includes(key));
    if(!hit)return;
    if(e.type==='past'&&hit.classList.contains('pq-card'))hit.classList.add('open');
    // A hit inside a folded section must reveal the section, or the jump would
    // land on something the reader cannot see.
    const sec=hit.closest('section.learn-sec');
    if(sec&&sec.classList.contains('collapsed'))App.Shell.setSection(sec,true,false);
    hit.scrollIntoView({behavior:'smooth',block:'center'});
    hit.classList.add('mark-flash');setTimeout(()=>hit.classList.remove('mark-flash'),2600);
  },80);
}
App.Search={build,run,wire,gotoResult};
})();

;
/* modules/quiz.js */
/* Owns the quiz: the live per-chapter run (`qs`) and its rendering and scoring.
   The score itself comes from engine.js (SM.quizScore); this module owns the
   badges, the completion result and the live state. Registers `window.SMApp.Quiz`. */
(function(){
'use strict';
const App=window.SMApp=window.SMApp||{},SM=window.SM;
let qs={};
function render(cn,questions){
  if(!questions.length){document.getElementById('panel-quiz').innerHTML='<p style="color:var(--t3)">No quiz available.</p>';return;}
  qs={total:questions.length,answered:0,correct:0,answers:{}};
  const ic=App.Shell.icon;
  const L='ABCDEF';
  let h=`<div class="quiz-header"><h3>Chapter ${cn} Quiz</h3><div class="quiz-progress"><div class="progress-bar" role="progressbar" aria-label="Questions answered" aria-valuemin="0" aria-valuemax="${questions.length}" aria-valuenow="0" id="qBar"><div class="progress-fill" id="qProg" style="width:0%"></div></div><span class="progress-text" id="qProgT">0/${questions.length}</span></div><div class="quiz-score"><span class="score-badge score-correct" id="sC">${ic('check')} 0</span><span class="score-badge score-wrong" id="sW">${ic('x')} 0</span></div></div>`;
  questions.forEach((q,i)=>{h+=`<div class="quiz-card" id="qc-${i}"><div class="q-number">Question ${i+1} of ${questions.length}</div><div class="q-text">${q.q}</div><div class="q-options">${q.options.map((o,j)=>`<div class="q-option" role="button" tabindex="0" aria-label="Option ${L[j]}: ${o}" onclick="APP.ans(${i},${j})"><span class="opt-letter">${L[j]}</span><span>${o}</span></div>`).join('')}</div><div class="q-explanation" id="qe-${i}"><strong>Why:</strong> ${q.explanation||''}</div></div>`;});
  h+=`<div class="quiz-result" id="quizResult"><div class="big-emoji"></div><div class="result-msg"></div><div class="result-sub"></div><div class="xp-earned"></div></div>`;
  h+=`<button class="quiz-reset" onclick="APP.load(${cn})">${ic('refresh')} Retake this quiz</button>`;
  document.getElementById('panel-quiz').innerHTML=h;
}
function answer(qi,oi){
  const ch=App.Shell.chapters()[App.Shell.cur()];if(!ch||!ch.quiz)return;
  const q=ch.quiz[qi],card=document.getElementById('qc-'+qi);
  if(card.classList.contains('answered-correct')||card.classList.contains('answered-wrong'))return;
  const opts=card.querySelectorAll('.q-option');
  opts.forEach(o=>o.classList.add('disabled'));
  const ok=oi===q.answer;
  opts[oi].classList.add(ok?'correct':'wrong');
  if(!ok)opts[q.answer].classList.add('correct');
  card.classList.add(ok?'answered-correct':'answered-wrong');
  document.getElementById('qe-'+qi).classList.add('show');
  qs.answers=qs.answers||{};qs.answers[qi]=oi;
  const tally=SM.quizScore(ch.quiz,qs.answers);
  qs.answered=tally.answered;qs.correct=tally.correct;qs.total=tally.total;
  const p=App.Progress.state();
  if(ok){p.xp+=2;p.correctQ++;}
  p.totalQ++;App.Progress.save();App.Progress.updateStats();
  document.getElementById('qProg').style.width=(qs.answered/qs.total*100)+'%';
  document.getElementById('qProgT').textContent=qs.answered+'/'+qs.total;
  const qBar=document.getElementById('qBar');
  if(qBar)qBar.setAttribute('aria-valuenow',String(qs.answered));
  const ic=App.Shell.icon;
  document.getElementById('sC').innerHTML=ic('check')+' '+qs.correct;
  document.getElementById('sW').innerHTML=ic('x')+' '+(qs.answered-qs.correct);
  if(ok)App.Shell.toast(ic('check')+' Correct · +2 XP');
  // Check quiz completion
  if(qs.answered===qs.total){
    p.quizzes++;App.Progress.save();App.Progress.updateStats();
    const pct=SM.quizScore(ch.quiz,qs.answers).pct;
    p.chapterQuiz=p.chapterQuiz||{};
    p.chapterQuiz[App.Shell.cur()]={correct:qs.correct,total:qs.total,pct:pct};App.Progress.save();
    const res=document.getElementById('quizResult');
    /* The verdict states what the score means and what to do about it. No
       medal, no star, no congratulations: the number is the feedback, and a
       reader who got 4 of 10 needs the next action more than applause. */
    let sub='';
    if(pct>=90)sub='Every answer on this chapter was right. Move on to the next one.';
    else if(pct>=70)sub='Solid. Re-read the sections behind the ones you missed, then retake this.';
    else if(pct>=50)sub='Half there — the explanations above name what to revise.';
    else sub='Read the chapter through once more before retaking this quiz.';
    res.querySelector('.result-msg').textContent=pct+'%';
    res.querySelector('.result-sub').textContent=sub;
    res.querySelector('.xp-earned').textContent='+'+qs.correct*2+' XP from this quiz';
    res.classList.add('show');
  }
}
App.Quiz={render,answer};
})();

;
/* modules/past.js */
/* Owns the past-question list: the active filter, the rendering of one card per
   question, and the one-click wordings/answer expanders. Registers
   `window.SMApp.Past`. */
(function(){
'use strict';
const App=window.SMApp=window.SMApp||{};
let pastFilter='all';
const normQ=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
/* Every wording this ONE question was asked with: the card's own text first,
   then each paper found by tools/extract_occurrences.py. Normalised text is the
   key, so a paper whose wording repeats the card's is not shown twice. */
function pastVariants(q){
  const out=[],seen=new Set();
  const add=(year,marks,text,primary,answer)=>{
    const k=normQ(text);
    if(!text||seen.has(k))return;
    seen.add(k);
    out.push({year:String(year||''),marks:String(marks==null?'':marks),text,primary:!!primary,answer:answer||null});
  };
  add(q.year,q.marks,q.q,true,q.answer);
  // variants first: a variant carries the model answer written for that paper,
  // an occurrence carries only the wording. Either way the wording is kept.
  (q.variants||[]).forEach(v=>add(v.year,v.marks,v.q,false,v.answer));
  (q.occ||[]).forEach(o=>add(o.year,o.marks,o.q,false,null));
  // Only offer "its own model answer" when it actually differs from the one on
  // the card - the same answer twice under two wordings reads like a bug.
  const flat=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
  const seenAnswers=new Set([flat(q.answer)]);
  out.forEach(v=>{
    if(v.primary||!v.answer){v.answer=null;return}
    const k=flat(v.answer);
    if(!k||seenAnswers.has(k)){v.answer=null;return}
    seenAnswers.add(k);
  });
  return out;
}
function render(questions){
  const panel=document.getElementById('panel-past');
  if(!questions.length){panel.innerHTML='<p style="color:var(--t3)">No past questions available.</p>';return;}
  const rows=questions.map((q,i)=>({q,i}));
  const answered=rows.filter(r=>r.q.answer).length;
  const repeated=rows.filter(r=>(r.q.repeats||1)>=2).length;
  let list=rows;
  if(pastFilter==='answered')list=rows.filter(r=>r.q.answer);
  else if(pastFilter==='practice')list=rows.filter(r=>!r.q.answer);
  else if(pastFilter==='repeat')list=rows.filter(r=>(r.q.repeats||1)>=2);
  const practice=rows.length-answered;
  // The Practice pill only exists while there is something to practise: every
  // current card carries a model answer, so showing "Practice 0" would offer a
  // filter that can only ever come back empty.
  const ic=App.Shell.icon;
  let h='<div class="pq-filter">'+
    pill('all','All '+rows.length)+pill('answered',ic('check')+' Model answers '+answered)+(practice?pill('practice','Practice '+practice):'')+pill('repeat',ic('repeat')+' Repeated '+repeated)+'</div>';
  if(list.length){
    h+='<div class="pq-tools">'+
      '<button class="an-btn" onclick="APP.pastAll(true)">'+ic('chevron')+' Open every answer</button>'+
      '<button class="an-btn" onclick="APP.pastAll(false)">'+ic('chevronUp')+' Close every answer</button>'+
      '<button class="an-btn" onclick="APP.pastAllVariants()">'+ic('layers')+' Show every wording</button></div>';
  }
  h+='<h3>Exam questions <span class="pq-count">'+rows.length+' distinct questions · '+answered+' with a model answer · '+(rows.length-answered)+' practice</span></h3>';
  if(!list.length){h+='<p style="color:var(--t3)">No questions in this filter.</p>';panel.innerHTML=h;return;}
  list.forEach(r=>{
    const q=r.q,i=r.i,rep=q.repeats||1;
    const variants=pastVariants(q);
    const others=variants.filter(v=>!v.primary);
    const papers=[...new Set(variants.map(v=>v.year).filter(Boolean))];
    const freq=rep>=4?'high':(rep>=2?'mid':'low');
    const body=q.answer?('<div class="pq-answer-inner">'+q.answer+'</div>')
      :'<div class="pq-pending"><strong>Practice question — model answer not written yet.</strong><br>Kept on the site so nothing is missing from the question list. Attempt it from the chapter notes: the same topic is worked in the answered questions above.</div>';
    const more=others.length?('<div class="pq-more">'+
        '<button class="pq-more-btn" aria-expanded="false" onclick="APP.tVariants('+i+',event)">'+ic('file')+' Same question in '+papers.length+' paper'+(papers.length>1?'s':'')+' — show each wording <span class="caret">'+ic('chevron')+'</span></button>'+
        '<div class="pq-variants" id="pv-'+i+'" hidden>'+variants.map((v,vi)=>
          '<div class="pq-variant'+(v.primary?' is-primary':'')+'">'+
          '<div class="pq-variant-meta">'+App.Shell.esc(v.year||'paper on record')+'<em>'+App.Shell.esc(v.marks?v.marks+' marks':'')+(v.primary?' · as written above':'')+'</em></div>'+
          '<p>“'+App.Shell.esc(v.text)+'”</p>'+
          (v.answer?'<button class="pq-var-btn" aria-expanded="false" onclick="APP.tVariantAnswer('+i+','+vi+',event)">its own model answer<span class="caret">'+ic('chevron')+'</span></button><div class="pq-var-answer" id="pva-'+i+'-'+vi+'" hidden></div>':'')+
          '</div>').join('')+
          (rep>papers.length?'<p class="pq-note">The question bank counts '+rep+' appearances in total; the remaining ones are paraphrases with no paper text on record.</p>':'')+
        '</div></div>'):'';
    h+='<div class="pq-card'+(q.answer?'':' practice')+'" id="pq-'+i+'"><div class="pq-question" role="button" tabindex="0" aria-expanded="false" aria-label="'+App.Shell.esc(q.year+' • '+q.marks+' marks: '+q.q).slice(0,140)+'" onclick="APP.tpq('+i+')">'+
      '<div class="pq-meta"><span class="pq-year">'+App.Shell.esc(q.year||'')+'</span><span class="pq-marks">'+App.Shell.esc(q.marks||'')+' marks</span>'+(rep>=2?'<span class="pq-repeat" data-freq="'+freq+'">asked '+rep+'×</span>':'')+'</div>'+pageChips(q)+
      '<div class="pq-text">'+App.Shell.esc(q.q)+((papers.length>1)?'<div class="pq-papers">'+papers.map(y=>'<span class="pq-paper">'+App.Shell.esc(y)+'</span>').join('')+'</div>':'')+'</div><div class="pq-toggle">'+ic('chevron')+'</div></div>'+
      '<div class="pq-answer">'+body+more+'</div></div>';
  });
  panel.innerHTML=h;
}
/* The pages of the class notes this answer's numbers were read off. The chip
   only names the page; app.js owns what a click does, so a citation is data. */
function pageChips(q){
  const ids=q.src||[];
  if(!ids.length)return '';
  return '<div class="pq-src">'+ids.map(id=>{
    const p=(window.NOTE_PAGES||{})[id];
    const label=p?p.p:id, title=p?(p.p+' — '+p.t):'Class notes';
    return '<button class="page-chip" type="button" data-page="'+App.Shell.esc(id)+'" title="'+App.Shell.esc(title)+'">'+App.Shell.esc(label)+'</button>';
  }).join('')+'</div>';
}
function pill(key,label){return '<button class="pq-pill'+(pastFilter===key?' on':'')+'" onclick="APP.pastFilter(\''+key+'\')">'+label+'</button>'}
function setFilter(f){pastFilter=f;const c=App.Shell.chapters()[App.Shell.cur()];if(c)render(c.past||[])}
function toggle(i){
  const c=document.getElementById('pq-'+i);if(!c)return;
  c.classList.toggle('open');
  const head=c.querySelector('.pq-question');
  if(head)head.setAttribute('aria-expanded',c.classList.contains('open')?'true':'false');
}
/* A variant that has a model answer of its own can show it, still inside the
   one card: the wording and the answer written for that paper. */
function toggleVariantAnswer(i,vi,ev){
  if(ev)ev.stopPropagation();
  const box=document.getElementById('pva-'+i+'-'+vi);
  if(!box)return;
  const btn=box.previousElementSibling;
  if(box.hasAttribute('hidden')){
    if(!box.dataset.filled){
      const v=pastVariants((App.Shell.chapters()[App.Shell.cur()].past||[])[i]||{})[vi];
      if(!v||!v.answer)return;
      box.innerHTML='<div class="pq-answer-inner">'+v.answer+'</div>';
      box.dataset.filled='1';
      App.Shell.enhanceContent(box);
    }
    box.removeAttribute('hidden');
    if(btn)btn.setAttribute('aria-expanded','true');
  }else{
    box.setAttribute('hidden','');
    if(btn)btn.setAttribute('aria-expanded','false');
  }
}
/* The one-click expander: reveal this question's other papers' wordings. */
function toggleVariants(i,ev){
  if(ev){ev.stopPropagation()}
  const box=document.getElementById('pv-'+i),btn=box&&box.previousElementSibling;
  if(!box)return;
  const open=box.hasAttribute('hidden');
  box.toggleAttribute('hidden',!open);
  if(btn)btn.setAttribute('aria-expanded',open?'true':'false');
}
function all(open){
  document.querySelectorAll('#panel-past .pq-card').forEach(c=>{
    c.classList.toggle('open',open);
    const head=c.querySelector('.pq-question');
    if(head)head.setAttribute('aria-expanded',open?'true':'false');
  });
}
/* Reveal one card by index, with its answer - what a `#/q/<ch>-<i>` link means.
   Returns false when the link names a card this chapter does not have, so the
   caller can skip the scroll instead of jumping to nowhere. */
function openOne(i){
  const card=document.getElementById('pq-'+i);
  if(!card)return false;
  card.classList.add('open');
  const head=card.querySelector('.pq-question');
  if(head)head.setAttribute('aria-expanded','true');
  return true;
}
function allVariants(){
  let any=false;
  document.querySelectorAll('#panel-past .pq-variants').forEach(v=>{if(v.hasAttribute('hidden'))any=true});
  document.querySelectorAll('#panel-past .pq-variants').forEach(v=>{
    v.toggleAttribute('hidden',!any);
    const b=v.previousElementSibling;if(b)b.setAttribute('aria-expanded',any?'true':'false');
  });
  document.querySelectorAll('#panel-past .pq-card').forEach(c=>{
    if(any)c.classList.add('open');
    const head=c.querySelector('.pq-question');
    if(head&&any)head.setAttribute('aria-expanded','true');
  });
}
App.Past={render,setFilter,toggle,toggleVariants,toggleVariantAnswer,all,allVariants,openOne};
})();

;
/* modules/exam.js */
/* Owns the mock exam: the assembled paper, the countdown and the self-marking.
   The allocation and the marking live in engine.js (SM.buildPaper/SM.paperScore);
   this module owns `EXAM`, the timer and the rendering. Registers
   `window.SMApp.Exam`. */
(function(){
'use strict';
const App=window.SMApp=window.SMApp||{},SM=window.SM;
let EXAM=null,EXAM_TIMER=null;
function start(){
  const items=SM.buildPaper(App.Shell.chapters(),{shuffle:App.Shell.shuffle});
  EXAM={items,revealed:{},marked:{},submitted:false,
        total:items.reduce((a,i)=>a+i.marks,0),
        // The countdown is derived from a wall-clock deadline, never from a
        // decrementing counter: a throttled or backgrounded tab fires the
        // interval late, and decrementing would hand back time the candidate
        // never had. `left` is only the deadline rendered for the UI.
        deadline:Date.now()+180*60*1000,left:180*60};
  clearInterval(EXAM_TIMER);
  EXAM_TIMER=setInterval(tick,1000);
  render();
}
function tick(){
  if(!EXAM||EXAM.submitted)return;
  EXAM.left=Math.max(0,Math.round((EXAM.deadline-Date.now())/1000));
  const el=document.getElementById('examTimer');
  if(el){el.textContent=fmtClock(EXAM.left);el.classList.toggle('calm',EXAM.left>3600)}
  if(EXAM.left<=0){clearInterval(EXAM_TIMER);submit(true)}
}
// Returning to a throttled tab must correct the clock at once, not at the next
// late interval; tick() no-ops when there is no live paper.
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
function fmtClock(s){s=Math.max(0,s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h+':'+String(m).padStart(2,'0')+':'+String(x).padStart(2,'0')}
function render(){
  const el=document.getElementById('panel-exam');
  const ic=App.Shell.icon;
  if(!EXAM){
    el.innerHTML='<div class="an-sec"><h3>'+ic('clock')+' Mock exam — a full '+SM.EXAM_TOTAL+'-mark paper</h3>'+
      '<p style="font-size:13.5px;color:var(--t2);line-height:1.75">A complete paper is assembled from the past questions that have model answers, and it always totals <strong>'+SM.EXAM_TOTAL+' marks</strong> taken in 3 hours. Each chapter contributes as close to its syllabus weight — <strong>8 + 6 + 6 + 6 + 6 + 12 + 6 + 10</strong> — as its pool of answered questions allows; where no set of answers in a chapter adds up to exactly its weight, the chapter contributes the nearest total instead and the breakdown after the paper names it.</p>'+
      '<ul style="font-size:13.5px;color:var(--t2);line-height:1.8;margin:10px 0 10px 20px"><li>Attempt each question on paper first, then reveal the model answer.</li>'+
      '<li>Mark yourself <strong>Got it</strong> or <strong>Missed it</strong> — the score is built from your own honest marking.</li>'+
      '<li>Questions marked as repeated are the ones that actually come back, so they carry the most exam value.</li>'+
      '<li>Take it with the timer running to practise the 3-hour pace.</li></ul>'+
      '<div class="an-btns"><button class="an-btn" onclick="APP.startExam()">'+ic('play')+' Start the 3-hour paper</button></div></div>';
    return;
  }
  const {score,markedCount,byChapter}=SM.paperScore(EXAM.items,EXAM.marked);
  let h='<div class="exam-head">'+
    '<div><div>Mock exam — '+EXAM.items.length+' questions · '+EXAM.total+' marks</div>'+
    '<div style="font-size:12px;color:var(--t3);margin-top:4px">'+(EXAM.submitted?'Paper submitted':'Attempt each question, then reveal and self-mark')+'</div></div>'+
    (EXAM.submitted?'':'<div class="exam-timer" id="examTimer">'+fmtClock(EXAM.left)+'</div>')+'</div>';
  if(EXAM.submitted){
    const pct=Math.round(score/EXAM.total*100);
    const verdict=pct>=70?'Distinction pace — keep this up':(pct>=50?'Solid — review the missed topics':'Needs revision — start with the missed chapters');
    h+='<div class="exam-result"><div class="big">'+score+'/'+EXAM.total+'</div><div class="sub">'+pct+'% self-assessed · '+verdict+'</div></div>';
    h+='<div class="an-sec"><h3>Breakdown by chapter</h3>'+
        '<p style="font-size:12px;color:var(--t3);margin-bottom:10px">Every bar is out of the marks this paper actually set for that chapter, so a chapter you answered perfectly reads 100%. The denominators add up to the '+EXAM.total+' marks above; a chapter that could not reach its syllabus weight carries that weight beside it.</p>';
    byChapter.forEach(({ch,got,avail})=>{
      const weight=SM.EXAM_WEIGHTS[ch-1];
      h+=App.Shell.bar('Ch '+ch+' · '+App.Shell.meta[ch-1].t.slice(0,14),Math.round(got/avail*100),got+'/'+avail+' marks'+(avail===weight?'':' (syllabus '+weight+')'));
    });
    h+='</div><div class="an-btns"><button class="an-btn" onclick="APP.startExam()">'+ic('refresh')+' New paper</button>'+
       '<button class="an-btn" onclick="APP.clearExam()">'+ic('arrowLeft')+' Back</button></div>';
  }
  h+='<div style="margin-top:16px">';
  EXAM.items.forEach((it,idx)=>{
    const rev=EXAM.revealed[idx],mk=EXAM.marked[idx];
    h+='<div class="exam-q"><div class="top"><div class="qt">'+(idx+1)+'. '+App.Shell.esc(it.q.q)+'</div><div class="qm">'+it.marks+' mark'+(it.marks>1?'s':'')+'</div></div>'+
      '<div class="qmeta">Ch '+it.ch+' — '+App.Shell.esc(App.Shell.meta[it.ch-1].t)+' · '+App.Shell.esc(it.q.year)+' · from '+App.Shell.esc(it.q.marks)+' marks in the original paper'+
      (it.repeats>=2?' · asked '+it.repeats+'× in past papers':'')+'</div>';
    if(!rev){
      h+='<div class="exam-actions"><button class="an-btn" onclick="APP.revealExam('+idx+')">'+ic('eye')+' Reveal model answer</button></div>';
    }else{
      h+='<div class="pq-answer-inner" style="border-top:1px solid var(--brd);padding:14px 0 0">'+(it.q.answer||'<em>No model answer.</em>')+'</div>';
      h+='<div class="exam-actions"><span class="exam-marked" style="color:'+(mk===true?'var(--sec-l)':mk===false?'var(--dan-l)':'var(--t3)')+'">'+(mk===true?'marked correct':mk===false?'marked missed':'not self-marked yet')+'</span></div>';
      h+='<div class="exam-actions"><button class="an-btn" onclick="APP.markExam('+idx+',true)">'+ic('check')+' I got this</button>'+
         '<button class="an-btn danger" onclick="APP.markExam('+idx+',false)">'+ic('x')+' I missed this</button></div>';
    }
    h+='</div>';
  });
  h+='</div>';
  if(!EXAM.submitted){
    h+='<div class="an-btns" style="margin-top:8px"><button class="an-btn" onclick="APP.submitExam(false)">'+ic('check')+' Finish and score ('+score+' marks so far, '+markedCount+'/'+EXAM.items.length+' self-marked)</button></div>';
  }
  el.innerHTML=h;
}
function reveal(i){EXAM.revealed[i]=true;render()}
function mark(i,ok){
  EXAM.marked[i]=!!ok;
  const p=App.Progress.state();
  if(ok)p.xp+=2;
  p.examAttempts=(p.examAttempts||0)+1;
  App.Progress.save();App.Progress.updateStats();render();
  if(ok)App.Shell.toast(App.Shell.icon('check')+' +2 XP');
}
function submit(auto){
  EXAM.submitted=true;clearInterval(EXAM_TIMER);
  const score=EXAM.items.reduce((a,i,idx)=>a+(EXAM.marked[idx]?i.marks:0),0);
  const p=App.Progress.state();
  p.examBest=Math.max(p.examBest||0,score);
  p.xp+=10;App.Progress.save();App.Progress.updateStats();render();
  App.Shell.toast((auto?'Time is up — ':'')+'paper scored '+score+'/'+EXAM.total+' · +10 XP');
}
function clear(){clearInterval(EXAM_TIMER);EXAM=null;render()}
App.Exam={start,render,reveal,mark,submit,clear};
})();

;
/* app.js */
/* The shell: it owns the shared data (the chapters, the chapter metadata, the
   chapter on screen), the design helpers, the navigation, the Analysis tab and
   the theme — and it wires the feature modules together.

   Each feature owns its own state in its own module:
     modules/progress.js   progress (localStorage 'sm-progress'), XP, streak,
                           the stats readout and export/import/reset
     modules/quiz.js       the live per-chapter quiz run
     modules/past.js       the past-question list and its filter
     modules/search.js     the search index and the current hit list
     modules/exam.js       the assembled mock paper, its timer and self-marking

   The modules read the chapter data and each other through `window.SMApp`;
   engine.js (window.SM) holds the pure decisions; this file registers
   `window.SMApp.Shell` for the handful of functions the modules call back into
   (render, navigate, toast, escape). It is loaded last, so the modules exist
   before it runs. */
(function(){
'use strict';
const App=window.SMApp=window.SMApp||{},SM=window.SM;
/* Which course this shell is running. `window.COURSE` is declared by the entry
   page before this file loads: index.html leaves it undefined, so the
   Simulation defaults below apply and nothing about that site changes;
   dcc-site/index.html defines its own course and gets the same shell with its
   own chapters, weights and storage namespace.

   `NS` is the localStorage namespace. Two courses on one origin must not share
   a progress record, and a reader who studies both should be able to keep both
   records - so every key is prefixed with the course id. */
const COURSE=window.COURSE||{};
const NS=COURSE.id||'sm';
const Progress=App.Progress,Quiz=App.Quiz,Past=App.Past,Search=App.Search,Exam=App.Exam;
const CH=window.CHAPTERS||{};
let cur=1;
/* Chapter metadata. No emoji: the chapter number is the identifier a reader
   actually navigates by, and eight different pictograms competed with it for
   attention without adding one bit of information. */
const meta=COURSE.meta||[
  {n:1,t:'Concept of Simulation',m:8,h:6},
  {n:2,t:'Monte Carlo Method',m:6,h:4},
  {n:3,t:'Continuous Systems',m:6,h:5},
  {n:4,t:'Queuing System',m:6,h:5},
  {n:5,t:'Verification & Validation',m:6,h:4},
  {n:6,t:'Random Number Generation',m:12,h:6},
  {n:7,t:'Simulation Output Analysis',m:6,h:5},
  {n:8,t:'Simulation Language',m:10,h:5}
];
/* How many chapters there are. It used to be the literal 8 in five places
   across this file and two in engine.js; a nine-chapter course (DCC) is a
   config change now rather than a hunt for the numbers. */
const N=meta.length;
/* ---------------- Icons ---------------- */
/* One drawn alphabet for the whole interface, replacing the emoji it used to
   be built out of. Every icon is a 24x24 outline built from primitives -
   circles, rects, straight lines, simple polylines - so they share one stroke
   weight, take currentColor from the text they sit in, scale with the font
   size, and render identically on every OS instead of being whatever that
   platform's emoji font happens to draw.
   Geometry over decoration: this is a study tool, not a sticker book. */
const ICONS={
  book:'<path d="M12 6.6S9.7 4.6 6.2 4.6H4v13.1h2.2c3.5 0 5.8 2 5.8 2s2.3-2 5.8-2H20V4.6h-2.2C14.3 4.6 12 6.6 12 6.6Z"/><path d="M12 6.6v13.1"/>',
  checklist:'<path d="M4 6.2 5.6 7.8 8.6 4.8"/><path d="M4 12.4 5.6 14 8.6 11"/><path d="M4 18.6 5.6 20 8.6 17"/><path d="M11.8 6.4H20"/><path d="M11.8 12.4H20"/><path d="M11.8 18.6H20"/>',
  file:'<path d="M13.6 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8.4Z"/><path d="M13.6 3.5v4.9h4.9"/><path d="M9 13.2h6"/><path d="M9 16.6h4"/>',
  chart:'<path d="M4 20h16"/><path d="M7.2 20v-5.4"/><path d="M12 20V9.6"/><path d="M16.8 20V6"/>',
  clock:'<circle cx="12" cy="12" r="8.25"/><path d="M12 7.4V12l3.1 1.9"/>',
  target:'<circle cx="12" cy="12" r="8.25"/><circle cx="12" cy="12" r="3.4"/>',
  calendar:'<rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M3.5 10.2h17"/><path d="M8.2 3.4v4"/><path d="M15.8 3.4v4"/>',
  repeat:'<path d="M4 11.2V9.6a4 4 0 0 1 4-4h9"/><path d="M14.6 3 17.6 5.6 14.6 8.2"/><path d="M20 12.8v1.6a4 4 0 0 1-4 4H7"/><path d="M9.4 21 6.4 18.4 9.4 15.8"/>',
  alert:'<path d="M12 4.6 20.8 19.4H3.2Z"/><path d="M12 10v3.9"/><circle cx="12" cy="16.9" r=".9" fill="currentColor" stroke="none"/>',
  download:'<path d="M12 3.6v10.9"/><path d="M7.6 10.1 12 14.5l4.4-4.4"/><path d="M4.6 20.4h14.8"/>',
  upload:'<path d="M12 14.5V3.6"/><path d="M7.6 8 12 3.6 16.4 8"/><path d="M4.6 20.4h14.8"/>',
  trash:'<path d="M4.6 7h14.8"/><path d="M9.6 7V4.6h4.8V7"/><path d="M6.6 7l1 13.4h8.8l1-13.4"/><path d="M10.4 10.8v6"/><path d="M13.6 10.8v6"/>',
  eye:'<path d="M2.6 12S6.1 6.2 12 6.2 21.4 12 21.4 12 17.9 17.8 12 17.8 2.6 12 2.6 12Z"/><circle cx="12" cy="12" r="2.7"/>',
  play:'<path d="M8.2 5.6 18.4 12 8.2 18.4Z"/>',
  check:'<path d="M4.6 12.6 9.6 17.6 19.4 6.6"/>',
  x:'<path d="M6.2 6.2 17.8 17.8"/><path d="M17.8 6.2 6.2 17.8"/>',
  chevron:'<path d="M6.2 9.4 12 15.2l5.8-5.8"/>',
  chevronUp:'<path d="M6.2 14.6 12 8.8l5.8 5.8"/>',
  arrowUp:'<path d="M12 19.4V4.6"/><path d="M6.2 10.4 12 4.6l5.8 5.8"/>',
  arrowRight:'<path d="M4.6 12h14.8"/><path d="M13.6 6.2 19.4 12l-5.8 5.8"/>',
  arrowLeft:'<path d="M19.4 12H4.6"/><path d="M10.4 6.2 4.6 12l5.8 5.8"/>',
  refresh:'<path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 4.4V10h-5.6"/>',
  search:'<circle cx="10.75" cy="10.75" r="6.25"/><path d="M15.4 15.4 20 20"/>',
  menu:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.8v2"/><path d="M12 19.2v2"/><path d="M2.8 12h2"/><path d="M19.2 12h2"/><path d="M5.5 5.5 6.9 6.9"/><path d="M17.1 17.1l1.4 1.4"/><path d="M18.5 5.5 17.1 6.9"/><path d="M6.9 17.1 5.5 18.5"/>',
  moon:'<path d="M20.2 14.6A8.6 8.6 0 0 1 9.4 3.8a8.6 8.6 0 1 0 10.8 10.8Z"/>',
  sparkle:'<path d="M12 3.4l1.9 5.7 5.7 1.9-5.7 1.9L12 18.6l-1.9-5.7L4.4 11l5.7-1.9Z"/>',
  info:'<circle cx="12" cy="12" r="8.25"/><path d="M12 11.2v5.4"/><circle cx="12" cy="7.9" r=".95" fill="currentColor" stroke="none"/>',
  layers:'<path d="M12 3.6 3.6 8 12 12.4 20.4 8Z"/><path d="M3.6 12.6 12 17l8.4-4.4"/><path d="M3.6 16.8 12 21.2l8.4-4.4"/>',
  expand:'<path d="M4.6 9.4V4.6h4.8"/><path d="M14.6 4.6h4.8v4.8"/><path d="M19.4 14.6v4.8h-4.8"/><path d="M9.4 19.4H4.6v-4.8"/>',
  /* The width pair. A narrow column and a wide one, drawn as the same rounded
     rectangle at two widths: the control is about how much of the window the
     text takes, so the glyph is about how much of the square the rectangle
     takes. */
  column:'<rect x="8.7" y="4" width="6.6" height="16" rx="1.4"/>',
  wide:'<rect x="3.2" y="4" width="17.6" height="16" rx="1.4"/>'
};
function icon(name,cls){
  const d=ICONS[name];
  if(!d)return '';
  return '<svg class="i'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
}
/* ---------------- Reading modes, and the two widths ----------------
   Paper is the default: the site is read far more often in daylight than in the
   dark, and the old default of a blue-black dashboard made every session start
   in the wrong room. Whatever the reader picks is remembered.

   Eight modes is why the top-bar control is a palette that opens a picker
   rather than the old sun/moon switch - with eight modes a two-state button has
   nothing to toggle. THEMES here is the source of truth for that picker, and it
   has to stay in step with two places that cannot read it:
     * assets/css/tokens.css, which declares one [data-theme="..."] block per id
       (a block that is missing means every token in it is UNDEFINED, not
       inherited from the base theme);
     * the boot script in each entry page, which has to set the mode before the
       first paint and so cannot wait for this file to load.
   tools/check_themes.py fails when the three lists drift apart.

   `strip` is the five swatches the mode was designed from - the picker shows
   them, so each tile reads like the palette it came from. `meta` is the browser
   chrome colour (a phone's address bar) and must match that mode's --bg. */
const THEMES=[
  {id:'light',      name:'Paper',              kind:'light', meta:'#fbfaf8', strip:['#fbfaf8','#f4f2ed','#eef3f9','#2c4a6e','#1b1a17']},
  {id:'dark',       name:'Lamp',               kind:'dark',  meta:'#191712', strip:['#191712','#232019','#37526f','#3f6e9e','#f4f1ea']},
  {id:'romantic',   name:'Romantic Blend',     kind:'light', meta:'#fcf2f5', strip:['#f5cdd0','#f4b3c7','#e69cba','#eb6e9b','#826e8b']},
  {id:'peacock',    name:'Peacock Feather',    kind:'light', meta:'#f4f9ee', strip:['#e1edd4','#cae5bc','#70d6c5','#4e9ce8','#4d52b4']},
  {id:'sunsetpeach',name:'Sunset View · Peach',kind:'light', meta:'#fdf6ea', strip:['#f5e4c4','#f5d6a2','#f5b297','#c78997','#8a99b1']},
  {id:'purpleblend',name:'Purple Blend',       kind:'dark',  meta:'#1a0a25', strip:['#2b103c','#3d2a5d','#572866','#8f529b','#ac91c0']},
  {id:'sunsetwine', name:'Sunset View · Wine', kind:'dark',  meta:'#230a11', strip:['#812d35','#934372','#b9689f','#c388a9','#536ca5']},
  {id:'eveningmix', name:'Evening Mix',        kind:'dark',  meta:'#0e0d15', strip:['#0e0d15','#182346','#3d5387','#7c83ad','#bfa9ba']},
  /* The ninth is derived, not declared - see custom-theme.js. What is fixed here
     is only what a reader who has never opened the picker sees, and it has to
     match [data-theme="custom"] in tokens.css, which tools/check_themes.py and
     tools/test_custom_theme.js both enforce. `kind`, `meta` and `strip` are
     replaced live by mode() below the moment there are two colours to derive
     from; these are the seed values. */
  {id:'custom',     name:'Yours',              kind:'light', meta:'#f6f5f2', strip:['#f6f5f2','#edebe4','#dedfee','#4f5bd5','#2b281e'], custom:true}
];
/* The other axis. Comfort is the phone and the small laptop; Full is a laptop
   run at full screen, where the centred column's margins were the complaint. */
const WIDTHS=[
  {id:'comfort', name:'Comfort', ico:'column', hint:'narrow centred column, short lines'},
  {id:'full',    name:'Full',    ico:'wide',   hint:'wide column, uses the whole screen'}
];
const html=document.documentElement,tBtn=document.getElementById('themeBtn'),wBtn=document.getElementById('widthBtn');
/* Derived palettes are memoised on the two colours they came from: derive()
   solves ~40 colours by walking, and mode() is called on every paint of the
   button and every open of the picker. */
let customMemo={key:'',val:null};
function customNow(){
  const s=CustomTheme.stored(),key=s.accent+'|'+s.surface;
  if(key!==customMemo.key){
    const pal=CustomTheme.derive(s.accent,s.surface);
    customMemo={key,val:{accent:s.accent,surface:s.surface,palette:pal,
                         record:CustomTheme.pack(pal,s.accent,s.surface)}};
  }
  return customMemo.val;
}
/* `mode(id)` is the single place that answers "what does this mode look like".
   Custom is the one id whose answer is not in the table above, so it is answered
   from the derivation instead - which means the top-bar swatches, the picker's
   Light/Dark label, the browser chrome and the applied palette all move together
   when the reader drags a colour, with nothing else to keep in step. */
const mode=id=>{
  const base=THEMES.find(t=>t.id===id)||THEMES[0];
  if(!base.custom)return base;
  const p=customNow().palette;
  return {id:'custom',name:base.name,kind:p.kind,meta:p.meta,strip:p.strip,custom:true};
};
const widthOf=id=>WIDTHS.find(w=>w.id===id)||WIDTHS[0];
function swatchRow(strip,cls){
  return '<span class="'+(cls||'tp-strip')+'" aria-hidden="true">'+
    strip.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span>';
}
/* The button's own glyph is a strip of the current mode's five colours, so the
   swatch in the top bar already says which room you are in. */
function paintThemeBtn(){
  const t=mode(html.getAttribute('data-theme'));
  tBtn.innerHTML=swatchRow(t.strip,'btn-strip');
  const label='Reading mode: '+t.name+' ('+t.kind+')';
  tBtn.title=label+' - choose another';
  tBtn.setAttribute('aria-label',label+', choose another');
}
function setTheme(id,save){
  const t=mode(id);
  // Custom is the one mode whose colours live INLINE on <html>, because they
  // cannot be written into a stylesheet. Inline beats every selector, so leaving
  // them there while another mode is selected would leave every other palette
  // painted in the reader's own colours - hence the else branch, which is not
  // tidiness but the difference between the switch working and not.
  if(t.custom){
    const now=customNow();
    CustomTheme.apply(now.palette,html);
    CustomTheme.remember(now.accent,now.surface,now.palette);
  }else{
    CustomTheme.clear(html);
  }
  html.setAttribute('data-theme',t.id);
  // The browser's own chrome - the mobile address bar, the PWA title bar -
  // follows the mode the reader chose, not the one the OS guessed.
  const meta=document.getElementById('themeColor');
  if(meta)meta.setAttribute('content',t.meta);
  paintThemeBtn();
  syncPicker();
  if(save!==false)localStorage.setItem(NS+'-theme',t.id);
}
/* A colour input fires `input` continuously while the picker is open. Each one
   re-derives the whole palette, applies it, and rewrites the cached copy the
   boot script reads - which is the reason a reload does not flash the seed. */
function tuneCustom(which,value){
  const s=CustomTheme.stored();
  const accent=which==='accent'?value:s.accent, surface=which==='surface'?value:s.surface;
  // Colours first, then drop the memo: customNow() derives FROM storage, so
  // writing the new value after invalidating would re-derive the old palette
  // and cache it under the new key.
  CustomTheme.remember(accent,surface);
  customMemo={key:'',val:null};
  const now=customNow();
  CustomTheme.remember(now.accent,now.surface,now.palette);
  CustomTheme.apply(now.palette,html);
  html.setAttribute('data-theme','custom');
  const meta=document.getElementById('themeColor');
  if(meta)meta.setAttribute('content',now.palette.meta);
  paintThemeBtn();
  syncPicker();
  if(pop)localStorage.setItem(NS+'-theme','custom');
}
/* The two colour wells, and the live swatches on the Custom tile. They are a
   separate block from the radio grid rather than inside the Custom button,
   because an <input> inside a <button> is invalid markup and the click would be
   swallowed by the button underneath it. */
function paintTune(){
  const row=pop&&pop.querySelector('#tpTune');
  if(!row)return;
  const on=html.getAttribute('data-theme')==='custom';
  row.hidden=!on;
  if(!on)return;
  const s=CustomTheme.stored();
  const a=row.querySelector('#tpAccent'),f=row.querySelector('#tpSurface');
  if(a&&a.value.toLowerCase()!==s.accent)a.value=s.accent;
  if(f&&f.value.toLowerCase()!==s.surface)f.value=s.surface;
}
function paintCustomTile(){
  const tile=pop&&pop.querySelector('.tp-item[data-mode="custom"]');
  if(!tile)return;
  const t=mode('custom');
  const strip=tile.querySelector('.tp-strip');
  if(strip)strip.innerHTML=t.strip.map(c=>'<i style="background:'+c+'"></i>').join('');
  const kind=tile.querySelector('.tp-txt span');
  if(kind)kind.textContent=t.kind==='dark'?'Dark':'Light';
}
function paintWidthBtn(){
  const w=widthOf(html.getAttribute('data-width')),other=w.id==='full'?'Comfort':'Full';
  wBtn.innerHTML=icon(w.ico);
  wBtn.setAttribute('aria-pressed',w.id==='full'?'true':'false');
  const label='Layout: '+w.name+' - '+w.hint+'. Switch to '+other+'.';
  wBtn.title=label;wBtn.setAttribute('aria-label',label);
}
function setWidth(id,save){
  const w=widthOf(id);
  html.setAttribute('data-width',w.id);
  paintWidthBtn();
  if(save!==false)localStorage.setItem(NS+'-width',w.id);
}
/* The picker.

   A radiogroup rather than a menu: the modes are one choice out of eight, and
   that is exactly what a screen reader should announce. Choosing a mode does NOT
   close the panel - the point of eight palettes is comparing them, so the page
   behind repaints and the panel stays until you pick something else, press Esc,
   or click away. */
let pop=null;
function tiles(){return pop?Array.prototype.slice.call(pop.querySelectorAll('.tp-item')):[];}
function buildPicker(){
  const el=document.createElement('div');
  el.className='theme-pop';
  el.id='themePop';
  el.setAttribute('role','dialog');
  el.setAttribute('aria-label','Reading mode');
  el.hidden=true;
  el.innerHTML=
    '<p class="tp-head"><b>Reading mode</b><span>'+THEMES.length+' modes · remembered on this device</span>'+
      // Sync is here rather than in the top bar because it is about the MODE, and
      // the mode is what this panel is for. It copies a link; see applyLink().
      '<button type="button" class="tp-sync" id="tpSync" title="Copy a link that opens this mode and this width on another device">Sync</button></p>'+
    '<div class="tp-grid" role="radiogroup" aria-label="Reading mode">'+
      THEMES.map(id=>{
        // through mode(), not the table: the Custom tile shows the reader's own
        // five colours and its current kind, both of which move as they drag.
        const t=mode(id.id);
        return '<button type="button" class="tp-item" role="radio" aria-checked="false" data-mode="'+t.id+'" tabindex="-1">'+
          swatchRow(t.strip)+
          '<span class="tp-txt"><b>'+t.name+'</b><span>'+(t.kind==='dark'?'Dark':'Light')+'</span></span>'+
          '<svg class="i tp-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.6 9.6 17 19 7"/></svg>'+
        '</button>';
      }).join('')+
    '</div>'+
    // Only shown while Custom is the chosen mode: two colour wells sitting under
    // eight finished palettes would read as a ninth palette you are meant to
    // colour in first, which is the wrong way round.
    '<div class="tp-tune" id="tpTune" hidden>'+
      '<p class="tp-sub">Your two colours - the rest is derived from them.</p>'+
      '<div class="tp-wells">'+
        '<label for="tpAccent">Accent<input type="color" id="tpAccent" aria-label="Accent colour"></label>'+
        '<label for="tpSurface">Page<input type="color" id="tpSurface" aria-label="Page colour"></label>'+
      '</div>'+
    '</div>';
  el.addEventListener('click',e=>{
    const b=e.target.closest('.tp-item');
    if(b){setTheme(b.dataset.mode);return;}
    if(e.target.closest('#tpSync'))shareAppearance();
  });
  // `input` and not `change`: dragging inside a colour well should repaint the
  // page behind the panel, which is the whole reason to have nine modes.
  el.addEventListener('input',e=>{
    if(e.target.id==='tpAccent')tuneCustom('accent',e.target.value);
    else if(e.target.id==='tpSurface')tuneCustom('surface',e.target.value);
  });
  el.addEventListener('keydown',e=>{
    // The colour wells are in this panel but not in the radio group: arrows
    // inside a colour input move its channel, and hijacking that would make the
    // well unusable.
    if(e.target.tagName==='INPUT'){
      if(e.key==='Escape'){e.preventDefault();closePicker();}
      return;
    }
    const list=tiles(),i=list.indexOf(document.activeElement);
    if(e.key==='Escape'){e.preventDefault();closePicker();return;}
    let n=null;
    if(e.key==='ArrowDown'||e.key==='ArrowRight')n=i+1;
    else if(e.key==='ArrowUp'||e.key==='ArrowLeft')n=i-1;
    else if(e.key==='Home')n=0;
    else if(e.key==='End')n=list.length-1;
    if(n===null)return;
    e.preventDefault();
    n=(n+list.length)%list.length;
    list.forEach(b=>b.tabIndex=-1);
    list[n].tabIndex=0;
    list[n].focus();
  });
  return el;
}
function syncPicker(){
  if(!pop)return;
  const cur=html.getAttribute('data-theme');
  tiles().forEach(b=>{
    const on=b.dataset.mode===cur;
    b.setAttribute('aria-checked',on?'true':'false');
    b.tabIndex=on?0:-1;
  });
  paintCustomTile();
  paintTune();
}
function openPicker(){
  if(!pop){
    pop=buildPicker();
    document.querySelector('.topbar-r').appendChild(pop);
  }
  syncPicker();
  pop.hidden=false;
  tBtn.setAttribute('aria-expanded','true');
  const cur=pop.querySelector('.tp-item[aria-checked="true"]')||tiles()[0];
  if(cur)cur.focus();
}
function closePicker(refocus){
  if(!pop||pop.hidden)return;
  pop.hidden=true;
  tBtn.setAttribute('aria-expanded','false');
  if(refocus!==false)tBtn.focus();
}
tBtn.setAttribute('aria-haspopup','true');
tBtn.setAttribute('aria-expanded','false');
tBtn.onclick=()=>{(pop&&!pop.hidden)?closePicker():openPicker();};
wBtn.onclick=()=>setWidth(html.getAttribute('data-width')==='full'?'comfort':'full');
document.addEventListener('pointerdown',e=>{
  if(!pop||pop.hidden)return;
  if(pop.contains(e.target)||tBtn.contains(e.target))return;
  closePicker(false);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePicker(false);});
/* ---------------- the link: how a choice reaches another device ----------------

   A reader who has picked their mode on a laptop should not have to pick it
   again on a phone, and the honest way to do that without an account or a
   backend is a URL - the format lives in custom-theme.js, with the reasoning.

   THE TWO HALVES MATTER EQUALLY. Sync() writes the reader's appearance into a
   link, and applyLink() is what makes opening that link on the other device
   change anything: without it the parameters would be decoration. */
function appearanceURL(){
  const s=CustomTheme.stored();
  return location.origin+location.pathname+location.hash+
    CustomTheme.link({theme:html.getAttribute('data-theme'),
                      width:html.getAttribute('data-width'),
                      accent:s.accent,surface:s.surface});
}
function shareAppearance(){
  const url=appearanceURL();
  const done=()=>toast('Link copied - open it on your other device');
  const ask=()=>window.prompt('Copy this link and open it on your other device',url);
  // Over https (GitHub Pages, Netlify) the clipboard API is available. Over
  // plain http it is not, which is exactly how this gets tested locally - hence
  // the prompt, which is not a fallback anyone should be embarrassed about: it
  // shows a selectable URL and works everywhere, including a denied permission.
  if(navigator.clipboard&&navigator.clipboard.writeText)
    navigator.clipboard.writeText(url).then(done,ask);
  else ask();
}
/* Opening a link that carries an appearance applies it AND stores it, so the
   next visit on this device needs no link. The parameters are then taken back
   off the URL: left in place, a reload would re-assert a mode the reader may
   have changed since - the link is a courier, not a setting. Only the SEARCH is
   rewritten; the site routes on the hash, and dropping that would lose the
   reader's place in the chapter. */
function applyLink(){
  let L;
  try{ L=CustomTheme.readLink(location.search); }catch(e){ return; }
  if(!L.theme&&!L.width)return;
  if(L.accent&&L.surface)CustomTheme.remember(L.accent,L.surface);
  if(L.theme&&THEMES.some(t=>t.id===L.theme))localStorage.setItem(NS+'-theme',L.theme);
  if(L.width)localStorage.setItem(NS+'-width',L.width);
  if(history.replaceState)history.replaceState(null,'',location.pathname+location.hash);
}
applyLink();
/* `false` = do not write these back: the boot script in the entry page already
   read the stored values and set both attributes before the first paint, so
   this call only paints the two buttons to match. */
setTheme(localStorage.getItem(NS+'-theme')||'light',false);
setWidth(localStorage.getItem(NS+'-width')||'comfort',false);
/* Toast */
/* A toast is the only feedback some actions give ("+10 XP", "Saved"), so it is
   a polite status region rather than a silent div. It enters and leaves with a
   transition rather than a keyframe animation: two "+2 XP" toasts a second
   apart must retarget from where the first one is, and a keyframe would snap
   it back to the top of the animation instead. */
function toast(msg){
  const t=document.createElement('div');
  t.className='toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');
  t.innerHTML=msg;document.body.appendChild(t);
  requestAnimationFrame(()=>t.classList.add('in'));
  setTimeout(()=>{t.classList.remove('in');t.classList.add('hide');setTimeout(()=>t.remove(),320)},2400);
}
/* ---------------- Helpers ---------------- */
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

/* ---------------- Design layer helpers ---------------- */
/* Wide comparison tables scroll instead of breaking the reading column, and a
   cell that holds nothing but a number is right-aligned in tabular monospace so
   digit columns line up. Applied to the rendered HTML, so no chapter file,
   quiz question or past answer has to change. */
function enhanceContent(root){
  if(!root)return;
  root.querySelectorAll('table').forEach(tb=>{
    const p=tb.parentElement;
    if(!p||p.classList.contains('table-scroll'))return;
    const wrap=document.createElement('div');
    wrap.className='table-scroll';
    p.insertBefore(wrap,tb);wrap.appendChild(tb);
    // A long table gets a scrolling box and a pinned header so the column
    // titles stay visible while the numbers scroll.
    const rows=tb.querySelectorAll('tbody tr').length||tb.querySelectorAll('tr').length;
    if(rows>=9)wrap.classList.add('tall');
  });
  root.querySelectorAll('table td').forEach(td=>{
    if(td.classList.contains('num'))return;
    const t=td.textContent.trim();
    if(t&&t.length<=14&&/^[-+]?[\d][\d,]*\.?\d*%?$/.test(t))td.classList.add('num');
  });
  // A figure is drawn in its own coordinate space, so its labels are only as
  // legible as the scale it is finally rendered at. Each one gets a floor of
  // 100% of its own viewBox width - its designed size - and below that the
  // wrapper scrolls sideways instead of shrinking the drawing.
  //
  // That floor used to be 85%. It was measured against the figures and the two
  // longest ones - the Ch 1 twelve-step flowchart and the Ch 8 event loop -
  // were already sitting *on* the floor, so they were scrolling sideways AND
  // rendering their loop labels at 9.6px, which is below the 11px this site
  // promises nothing goes under. They were paying the scroll cost for nothing.
  // At 100% those labels render at their authored 11.5px. Measured across all
  // 163 figure labels: nothing below 11px now, against a 9.63px worst case.
  root.querySelectorAll('svg[viewBox]').forEach(sv=>{
    const w=parseFloat(String(sv.getAttribute('viewBox')).trim().split(/[\s,]+/)[2]);
    if(w>0)sv.style.setProperty('--fig-min',Math.round(w)+'px');
  });
  /* A bitmap figure - one of the teacher's slides, or a rendered page from a
     deck - has no viewBox, so there is no designed size to read off. It does
     have width and height attributes, written from each file's real size when
     the page was built, and those are known BEFORE the image decodes. That is
     what makes this pass synchronous.

     naturalWidth looked equivalent and was not. These images are `loading=lazy`,
     so an off-screen one has no naturalWidth at all: the floor was never set,
     the wrapper never overflowed, and the slide rendered at column width with no
     way to open it - on a phone, which is the one reader the floor exists for.
     Measured on Unit 8: twelve images, none loaded, none with a floor.

     The floor is a LEGIBILITY floor rather than a designed size, and capped at
     980px so a tablet or desktop column is never made to scroll a picture that
     would have fitted. Below that the true width wins. Under either, the wrapper
     scrolls and offers the full-screen viewer, exactly as a wide drawing does. */
  const IMG_FLOOR_MAX=980;
  root.querySelectorAll('figure img').forEach(img=>{
    const w=parseInt(img.getAttribute('width'),10)||img.naturalWidth;
    if(w>0)img.style.setProperty('--fig-min',Math.min(w,IMG_FLOOR_MAX)+'px');
  });
  syncScrollers(root);
}
/* The way into the full-screen viewer. It is a <button>, not a note: the text it
   replaces ("Scrolls sideways for the full figure") described a problem, and this
   is the same sentence with a solution attached. aria-label names the target
   because "View full screen" on its own does not say what of. */
function expandBtn(el,kind){
  const b=document.createElement('button');
  b.type='button';
  b.className='xv-open';
  b.innerHTML=icon('expand')+'<span>View full screen</span>';
  b.setAttribute('aria-label','View this '+kind+' full screen, with zoom and pan');
  b.onclick=()=>openExhibit(el,b);
  return b;
}
/* Wide exhibits - tables, figures, worked numericals - scroll sideways whenever
   the column is narrower than they are. Two things have to hold for that to be
   usable, and neither happens by itself.

   1. The region must be reachable without a mouse. Chromium does NOT put an
      overflow container in the tab order on its own: measured here, the Ch 1
      flowchart with 286px of itself off-screen reported tabIndex -1 and could be
      moved by drag and by nothing else, so a keyboard user could not read the
      half of a diagram that a phone reader sees by default. A tabindex plus a
      name (the documented focusable-scroll-region pattern) is the fix, and the
      name is why the region is announced as "Scrollable figure" rather than
      showing up as an unnamed box.

   2. A reader has to be able to tell the drawing continues. A figure that stops
      halfway across can read as a broken image rather than as "scroll me", so an
      overflowing figure's caption says so - and stops saying it as soon as the
      window is wide enough for the whole drawing, because a wide monitor should
      not carry a note about a problem it does not have.

   Both are decided from measurement rather than from a media query. Whether an
   exhibit overflows is a question about the column it landed in, not about the
   window: the same table fits at 900px with the drawer and scrolls at 1024px
   with the chapter list open. */
const SCROLL_LABEL={
  'figure-wrap':'Scrollable figure \u2014 use the arrow keys or drag to see all of it',
  'table-scroll':'Scrollable table \u2014 use the arrow keys or drag to see all of it'
};
function syncScrollers(root){
  const scope=root||document;
  scope.querySelectorAll('.figure-wrap,.table-scroll,.code-block,.formula-box,.worked').forEach(el=>{
    // Observing an element twice is a no-op, so this can run on every pass.
    if(scrollerRO)scrollerRO.observe(el);
    // Reading clientWidth forces layout once per element, so this pass is only
    // worth running where the answer can have changed: see the call sites.
    const over=el.scrollWidth-el.clientWidth>2;
    if(over){
      el.tabIndex=0;
      // A scrolling table wrapper, code block or worked example is a generic
      // element, and a name on a generic element is not announced - so it needs
      // a role to carry the name. A <figure> already has one and is left alone
      // (aria-label names the figure itself, which is exactly what is wanted).
      if(el.tagName!=='FIGURE'&&!el.hasAttribute('role'))el.setAttribute('role','group');
      if(!el.hasAttribute('aria-label')){
        const cls=[...el.classList].find(c=>SCROLL_LABEL[c]);
        el.setAttribute('aria-label',SCROLL_LABEL[cls]||'Scrollable content \u2014 use the arrow keys or drag to see all of it');
      }
    }else{
      // Nothing is hidden any more, so it is not a tab stop and not a named
      // region: all three attributes are this function's own, never the content's.
      el.removeAttribute('tabindex');
      el.removeAttribute('role');
      el.removeAttribute('aria-label');
    }
    /* Offer the whole picture when a THIRD OR MORE of an exhibit is off-screen,
       and stay quiet about the rest. A 2px overflow needs no affordance, and at
       390px Chapter 2 has ten tables that scroll - a button on every one of them
       would turn a control into a tic. A table missing a third of itself is a
       different thing from one missing its last digit.

       That leaves the lightly-overflowing exhibits without a button, which is
       why the second route in is a tap on the exhibit itself: a figure only has
       to be wider than its column to be worth opening whole, not a third wider.
       See the tap handler below openExhibit.

       Gated on `over` as well as on the two-thirds test, and not just as an
       optimisation. A collapsed answer or a hidden tab panel measures 0 wide AND
       0 of hidden content, and `0-0 >= 0/3` is TRUE - so the raw comparison
       counts every folded exhibit on the page as mostly hidden and plants a
       button in it. Resting on a positive width is what makes "a third is
       hidden" mean what it says. */
    const mostlyHidden=over&&el.scrollWidth-el.clientWidth>=el.scrollWidth/3;
    if(el.classList.contains('figure-wrap')){
      const btn=el.querySelector(':scope > .xv-open');
      // Above the drawing, not in the caption below it. A tall figure is 934px
      // in a 844px viewport, so a button under it is a button the reader has to
      // scroll a whole diagram to reach; the caption was chosen to keep the
      // affordance at the START of the horizontal scroller, and the top of the
      // figure is at that same edge without also being below the fold.
      if(mostlyHidden&&!btn)el.insertBefore(expandBtn(el,'figure'),el.firstChild);
      else if(btn&&!mostlyHidden)btn.remove();
    }else if(el.classList.contains('table-scroll')){
      const prev=el.previousElementSibling,btn=prev&&prev.classList.contains('xv-open')?prev:null;
      if(mostlyHidden&&!btn)el.parentNode.insertBefore(expandBtn(el,'table'),el);
      else if(btn&&!mostlyHidden)btn.remove();
    }
  });
}
let scrollerSyncT=0;
/* A drag-resize fires this on every frame and each pass reads layout, so settle
   first. 120ms is under the threshold where the change reads as lag. */
function queueScrollerSync(){clearTimeout(scrollerSyncT);scrollerSyncT=setTimeout(()=>syncScrollers(),120)}

/* ---------------- Full-screen exhibit viewer ----------------
   A figure is drawn at its designed width - 640 to 950px - and a phone column is
   about 278. So a phone reader sees 39-55% of a diagram at a time and has to
   scroll the page sideways 2.6 screens to read one whole; that is not reading,
   that is assembling. Tapping an exhibit that does not fit opens it here
   instead: the drawing is cloned in at its designed size, scaled to fit the
   screen, and the reader pans and pinches from that whole-picture start.

   It is a CLONE, not the original moved in. Moving the live node would leave the
   chapter short by one figure while the overlay is open - the page behind would
   reflow and the scroll position would jump on close - and it would put the
   reader's chapter at the mercy of a modal. Cloning costs one id-rewrite pass
   and changes nothing on the page at all.

   The transform lives on a zero-sized layer at the stage's origin, so "zoom
   about the point under my fingers" is one translate and one scale about (0,0)
   and the arithmetic below stays checkable by hand. */
const xvDlg=document.getElementById('exhibitViewer'),xvStage=document.getElementById('xvStage'),
      xvPan=document.getElementById('xvPan'),xvTitleEl=document.getElementById('xvTitle'),
      xvPctEl=document.getElementById('xvPct'),xvCloseBtn=document.getElementById('xvClose'),
      xvInBtn=document.getElementById('xvIn'),xvOutBtn=document.getElementById('xvOut'),
      xvFitBtn=document.getElementById('xvFit');
let xv=null,xvIdSeq=0,xvTrigger=null,xvMoved=0,xvLastTap=0,xvLastTapAt=null;
const xvPts=new Map();

/* Ids inside the clone have to be made unique. Every figure carries its arrowhead
   in a <defs> with an id, and its paths point at it with url(#fx) - so a second
   copy of that id in the document leaves the reference resolving to whichever of
   the two the browser meets first. Rewriting the ids and every reference to them
   keeps the clone self-contained, and 'self-contained' is what makes cloning safe
   for exhibits nobody has written yet. */
function rewriteIds(c){
  const map=new Map();
  const add=n=>{const old=n.id;if(!old)return;map.set(old,'xv'+(++xvIdSeq));n.id=map.get(old)};
  if(c.id)add(c);
  c.querySelectorAll('[id]').forEach(add);
  if(!map.size)return c;
  const fix=v=>v.replace(/url\(\s*#([^)\s'"]+)\s*\)/g,(m,id)=>map.has(id)?'url(#'+map.get(id)+')':m)
                  .replace(/^#([^#\s]+)$/,(m,id)=>map.has(id)?'#'+map.get(id):m);
  c.querySelectorAll('*').forEach(n=>{
    for(const a of [...n.attributes]){
      if(a.name==='id')continue;
      // aria-labelledby holds ids with no '#' in front, so it is a token list
      // rather than a reference URL and needs its own pass.
      const v=(a.name==='aria-labelledby'||a.name==='aria-describedby')
        ? a.value.split(/\s+/).map(t=>map.get(t)||t).join(' ')
        : fix(a.value);
      if(v!==a.value)n.setAttribute(a.name,v);
    }
  });
  return c;
}

/* The clone is sized to the exhibit's DESIGNED width, not to the column it
   happened to land in - that is the entire point of the overlay. For a figure
   that is its own viewBox; for a table it is the full width the in-page scroller
   was hiding, read off the wrapper before the clone is detached from it. */
function prepareClone(wrap){
  const isFig=wrap.classList.contains('figure-wrap');
  /* The exhibit is a DIRECT CHILD of the wrapper, and that is load-bearing.

     An <img> is a figure too, and leaving it out of this lookup made a bitmap
     figure unopenable - the button appeared, because the wrapper really did
     overflow, and the tap did nothing, because prepareClone found no source and
     returned null. A control that exists and does nothing is worse than none.

     Adding it as a third fallback after a bare `querySelector('svg')` looked
     right and was not: an overflowing figure's button is inserted as the FIRST
     child of the wrapper, and that button's icon is an <svg class="i">. So the
     fallback matched the 24x24 expand icon and opened the overlay holding it -
     measured, the pan layer contained `svg.i` with a 24px inline width, not the
     slide. Every lookup here is scoped to direct children, so chrome that lives
     inside a control cannot be mistaken for the exhibit. */
  const src=isFig?(wrap.querySelector('svg.figure')
               ||wrap.querySelector(':scope > img')
               ||wrap.querySelector(':scope > svg'))
              :wrap.querySelector('table');
  if(!src)return null;
  const c=rewriteIds(src.cloneNode(true));
  if(isFig){
    const vb=src.getAttribute('viewBox'),d=vb&&vb.trim().split(/[\s,]+/).map(Number);
    if(d&&d[2]>0&&d[3]>0){
      // box-sizing is border-box site-wide and .figure carries padding, so the
      // CONTENT box is what has to be the viewBox size for the drawing's labels
      // to render at the size they were authored at.
      c.style.boxSizing='content-box';
      c.style.width=d[2]+'px';
      c.style.height=d[3]+'px';
    }else if(src.tagName==='IMG'&&src.naturalWidth>0){
      // A bitmap's own pixels are its coordinate space the way a viewBox is a
      // drawing's. `loading=lazy` is dropped from the clone for the same reason
      // the size is set: a lazy image inside an overlay that is already open is
      // a picture that may never arrive, and an unsized one cannot be fitted.
      c.style.boxSizing='content-box';
      c.style.width=src.naturalWidth+'px';
      c.style.height=src.naturalHeight+'px';
      c.removeAttribute('loading');
    }
  }else{
    c.style.width=Math.max(wrap.scrollWidth,wrap.clientWidth)+'px';
  }
  // The in-page chrome (.figure's 560px cap, .table-scroll's margins) is about
  // fitting the column, and the column is what this overlay exists to escape.
  c.style.maxWidth='none';
  c.style.minWidth='0';
  c.style.margin='0';
  return c;
}

/* Pointer coordinates arrive in viewport space and the pan layer is positioned
   from the stage's origin, so every gesture has to be rebased or a phone's URL
   bar (and this dialog's own toolbar) lands in the middle of the zoom. */
function xvLocal(cx,cy){
  const r=xvStage.getBoundingClientRect();
  return{x:cx-r.left,y:cy-r.top};
}
/* Content smaller than the stage is centred; content larger is clamped to its own
   edges. Together those mean the drawing can never be flung off-screen and lost,
   which is the one failure a pan gesture has no way to recover from. */
function xvClamp(){
  const w=xv.cw*xv.s,h=xv.ch*xv.s;
  xv.tx=w<=xv.sw?(xv.sw-w)/2:Math.min(0,Math.max(xv.sw-w,xv.tx));
  xv.ty=h<=xv.sh?(xv.sh-h)/2:Math.min(0,Math.max(xv.sh-h,xv.ty));
}
function xvApply(){
  if(!xv)return;
  xv.s=Math.max(xv.min,Math.min(xv.max,xv.s));
  xvClamp();
  xvPan.style.transform='translate('+xv.tx.toFixed(2)+'px,'+xv.ty.toFixed(2)+'px) scale('+xv.s.toFixed(4)+')';
  xvPctEl.textContent=Math.round(xv.s/xv.fit*100)+'%';
  // aria-disabled rather than disabled: a control that switches itself off as you
  // reach for it takes the focus ring with it.
  const lim=(btn,at)=>btn.setAttribute('aria-disabled',at?'true':'false');
  lim(xvOutBtn,xv.s<=xv.min+1e-6);
  lim(xvInBtn,xv.s>=xv.max-1e-6);
  xvFitBtn.setAttribute('aria-disabled',xv.s<=xv.fit+1e-6?'true':'false');
}
function xvZoomAt(px,py,next){
  if(!xv)return;
  const s=Math.max(xv.min,Math.min(xv.max,next));
  if(s===xv.s)return;
  // The point of the drawing under the fingers stays under the fingers.
  const cx=(px-xv.tx)/xv.s,cy=(py-xv.ty)/xv.s;
  xv.s=s;xv.tx=px-cx*s;xv.ty=py-cy*s;
  xvApply();
}
function xvZoomBy(f,px,py){
  if(!xv)return;
  xvZoomAt(px==null?xv.sw/2:px,py==null?xv.sh/2:py,xv.s*f);
}
function xvReset(){if(!xv)return;xv.s=xv.fit;xvApply()}

function xvTitleFor(wrap){
  // Both buttons are SIBLINGS of the drawing, never inside it, so the caption is
  // still just the caption and can be read straight out.
  const cap=wrap.querySelector('figcaption')||wrap.querySelector('caption');
  if(cap){
    const t=cap.textContent.replace(/\s+/g,' ').trim();
    if(t)return t;
  }
  const sec=wrap.closest('.learn-sec');
  const h=sec&&sec.querySelector('h2');
  if(h){const t=h.textContent.replace(/\s+/g,' ').trim();if(t)return t}
  return wrap.classList.contains('figure-wrap')?'Figure':'Table';
}

function openExhibit(wrap,trigger){
  if(!wrap||xvDlg.open)return false;
  const node=prepareClone(wrap);
  if(!node)return false;
  xvTitleEl.textContent=xvTitleFor(wrap);
  xvPan.textContent='';
  xvPan.appendChild(node);
  if(typeof xvDlg.showModal==='function')xvDlg.showModal();else xvDlg.setAttribute('open','');
  // The chapter behind must not move while the overlay is up: on a phone the two
  // are the same surface, and a stray drag off the stage would scroll the notes.
  document.documentElement.classList.add('xv-locked');
  // Measured with the dialog already open (a closed dialog has no stage) and with
  // the transform cleared, or offsetWidth would report the last scaled box.
  xvPan.style.transform='none';
  const cw=node.offsetWidth||node.scrollWidth,ch=node.offsetHeight||node.scrollHeight,
        sw=xvStage.clientWidth,sh=xvStage.clientHeight;
  if(!cw||!ch||!sw||!sh){closeExhibit();return false}
  const fit=Math.min(sw/cw,sh/ch);
  xv={cw,ch,sw,sh,fit,min:fit,max:Math.max(fit*8,3),s:fit,tx:0,ty:0};
  xvReset();
  xvTrigger=trigger||null;
  // Focus the way out rather than the first zoom button: the first thing a
  // reader wants confirmed is that they can leave.
  xvCloseBtn.focus();
  return true;
}
function xvTeardown(){
  xvPan.textContent='';
  xvPan.style.transform='none';
  document.documentElement.classList.remove('xv-locked');
  xvStage.classList.remove('grabbing');
  xvPts.clear();
  xv=null;
  const t=xvTrigger;
  xvTrigger=null;
  // Back to the button that opened it, so the reader lands where they left off
  // rather than at the top of the document.
  if(t&&document.contains(t))t.focus();
}
function closeExhibit(){
  // Closed first so the overlay leaves the top layer in this same task - tearing
  // down first would show one frame of an empty stage - and then the state is
  // cleared immediately rather than waiting for an event to come back.
  if(xvDlg.open)xvDlg.close();
  xvTeardown();
}
/* Every way out of the dialog ends the same way - the close button, Escape (which
   the engine handles itself, without my code running at all) and a tap on the
   empty stage - and only the first is a click of mine. What all three share is
   the `open` attribute going away, so that is the thing to watch.

   Watching the ATTRIBUTE rather than the dialog's `close` event is a fix, not
   belt-and-braces. Measured in the desktop app's embedded browser (Electron 33 /
   Chromium 130): close() removes `open` and sets dialog.open to false WITHOUT
   ever dispatching `close` - for a bare <dialog> as well as for this one, so it
   is the build and not the markup. A teardown hung off that event leaves the
   chapter locked against scrolling with no way back, which is exactly what it
   did until this observer replaced it. The event is deliberately not used. */
new MutationObserver(()=>{if(!xvDlg.open)xvTeardown()}).observe(xvDlg,{attributeFilter:['open']});
xvCloseBtn.onclick=()=>closeExhibit();
xvInBtn.onclick=()=>{if(xvInBtn.getAttribute('aria-disabled')!=='true')xvZoomBy(1.3)};
xvOutBtn.onclick=()=>{if(xvOutBtn.getAttribute('aria-disabled')!=='true')xvZoomBy(1/1.3)};
xvFitBtn.onclick=()=>xvReset();

/* Pan and pinch. Pointer events cover mouse, touch and pen with one code path,
   and the pointer set is a Map so a third finger landing mid-pinch does not
   scramble the two that are doing the work. */
xvStage.addEventListener('pointerdown',ev=>{
  if(!xv)return;
  xvStage.setPointerCapture(ev.pointerId);
  xvPts.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
  xvMoved=0;
  xvStage.classList.add('grabbing');
  ev.preventDefault();
});
xvStage.addEventListener('pointermove',ev=>{
  if(!xv||!xvPts.has(ev.pointerId))return;
  const was=xvPts.get(ev.pointerId),before=new Map(xvPts);
  xvPts.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
  ev.preventDefault();
  xvMoved+=Math.abs(ev.clientX-was.x)+Math.abs(ev.clientY-was.y);
  const pts=[...xvPts.values()];
  if(pts.length===1){
    xv.tx+=pts[0].x-was.x;
    xv.ty+=pts[0].y-was.y;
    xvApply();
    return;
  }
  if(pts.length===2&&before.size===2){
    const p=[...before.values()];
    const mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
    const m0=mid(p[0],p[1]),m1=mid(pts[0],pts[1]);
    const d0=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)||1,
          d1=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y)||1;
    const l=xvLocal(m1.x,m1.y);
    // Scale about the fingers' midpoint first, then follow the midpoint: that
    // order is what makes a pinch feel attached to the drawing.
    xvZoomAt(l.x,l.y,xv.s*(d1/d0));
    xv.tx+=m1.x-m0.x;
    xv.ty+=m1.y-m0.y;
    xvApply();
  }
});
function xvRelease(ev){
  const had=xvPts.get(ev.pointerId);
  xvPts.delete(ev.pointerId);
  if(!xvPts.size)xvStage.classList.remove('grabbing');
  if(!xv||!had)return;
  // Double-tap toggles the whole picture and twice it, zoomed where the finger
  // landed - the fastest route from "too small to read" to "big enough".
  if(xvMoved>10||xvPts.size){
    xvLastTap=0;xvLastTapAt=null;return;
  }
  const now=Date.now(),l=xvLocal(ev.clientX,ev.clientY);
  if(xvLastTapAt&&now-xvLastTap<320&&Math.hypot(l.x-xvLastTapAt.x,l.y-xvLastTapAt.y)<32){
    xvLastTap=0;xvLastTapAt=null;
    if(xv.s>xv.fit*1.15)xvReset();
    else xvZoomAt(l.x,l.y,xv.fit*2);
  }else{
    xvLastTap=now;xvLastTapAt=l;
  }
}
xvStage.addEventListener('pointerup',xvRelease);
xvStage.addEventListener('pointercancel',xvRelease);
/* Wheel and trackpad pinch share one curve. A trackpad pinch arrives as a wheel
   with ctrlKey set and much smaller deltas, hence the stronger constant - and the
   page must not scroll behind it, hence preventDefault on a non-passive listener. */
xvStage.addEventListener('wheel',ev=>{
  if(!xv)return;
  ev.preventDefault();
  const l=xvLocal(ev.clientX,ev.clientY);
  xvZoomAt(l.x,l.y,xv.s*Math.exp(-ev.deltaY*(ev.ctrlKey?0.01:0.0018)));
},{passive:false});
/* Tap the empty part of the stage to leave. Guarded on xvMoved because a pan also
   ends in a click when the finger went down and up on the same element - without
   the guard, every pan would close the viewer. */
xvDlg.addEventListener('click',ev=>{
  if(xvMoved>10)return;
  if(ev.target===xvDlg||ev.target===xvStage||ev.target===xvPan)closeExhibit();
});
xvDlg.addEventListener('keydown',ev=>{
  if(!xv)return;
  const step=48;
  let hit=true;
  switch(ev.key){
    case '+':case '=':xvZoomBy(1.25);break;
    case '-':case '_':xvZoomBy(1/1.25);break;
    case '0':xvReset();break;
    case 'ArrowLeft':xv.tx+=step;xvApply();break;
    case 'ArrowRight':xv.tx-=step;xvApply();break;
    case 'ArrowUp':xv.ty+=step;xvApply();break;
    case 'ArrowDown':xv.ty-=step;xvApply();break;
    default:hit=false;
  }
  if(hit)ev.preventDefault();
});

/* The second way in, and the one that covers the exhibits the metered button rule
   leaves alone: a tap on the exhibit itself. What separates a tap from the two
   gestures that share it is movement and selection. A sideways drag to scroll, a
   press-and-hold to select a row of figures, a click on a citation chip or a
   summary inside the exhibit - all of them end in a click event, and none of them
   means "open this". */
let xvTapAt=null,xvTapT=0;
const contentEl=document.getElementById('contentArea');
contentEl.addEventListener('pointerdown',ev=>{xvTapAt={x:ev.clientX,y:ev.clientY};xvTapT=Date.now()},true);
contentEl.addEventListener('click',ev=>{
  if(xvDlg.open)return;
  const t=ev.target;
  const sc=t&&t.closest?t.closest('.figure-wrap,.table-scroll'):null;
  if(!sc||!xvTapAt)return;
  if(t.closest('a,button,summary,input,label,select,textarea,[data-page]'))return;
  if(Math.abs(ev.clientX-xvTapAt.x)>8||Math.abs(ev.clientY-xvTapAt.y)>8)return;
  if(Date.now()-xvTapT>800)return;   // a long press is a selection, not a tap
  const sel=window.getSelection&&window.getSelection();
  if(sel&&!sel.isCollapsed)return;
  if(sc.scrollWidth-sc.clientWidth<=2)return;   // nothing hidden, nothing to open
  openExhibit(sc,null);
},true);

/* Whether an exhibit overflows is a property of the box it was handed, so the
   thing worth listening to is the box changing - not the click that caused it.

   This replaces a click listener on the content area, which only ever saw the
   reveals a person made by hand. The PROGRAMMATIC ones went unnoticed: the
   Expand/Collapse-all buttons and a search result that opens the past question it
   matched both expand answers without firing a click inside the content area.
   Measured at 360px, two past-question tables in Chapter 1 that hide 45% and 55%
   of themselves opened with no note and no tabindex - reachable again only by
   dragging. A ResizeObserver sees every route to the change instead: a folded
   answer opening (0x0 becomes 278x620), a panel becoming the visible one, a
   window resize.

   The callback only queues. The pass mutates the DOM - a figure's note adds a
   line to its caption, which changes the figure's height - and mutating an
   observed element from inside its own ResizeObserver callback is how you land
   the "loop completed with undelivered notifications" error. */
const scrollerRO='ResizeObserver' in window?new ResizeObserver(()=>queueScrollerSync()):null;
/* ---------------- Chapter sections ---------------- */
/* A chapter is 30-60 screens of notes. Each h2 section gets its own chevron so
   one section can be folded away, and the chapter carries one Expand/Collapse
   All control. Sections start expanded: nothing is hidden unless asked. */
function buildSections(){
  const box=document.querySelector('#panel-learn .learn-content');
  if(!box||box.dataset.secs==='1')return;
  const kids=[...box.childNodes];
  let sec=null;
  kids.forEach(node=>{
    if(node.nodeType===1&&node.tagName==='H2'){
      sec=document.createElement('section');
      sec.className='learn-sec';
      box.insertBefore(sec,node);
      const head=document.createElement('div');
      head.className='sec-head';
      sec.appendChild(head);
      head.appendChild(node);
      const btn=document.createElement('button');
      btn.type='button';
      btn.className='sec-toggle';
      btn.title='Collapse or expand this section';
      btn.setAttribute('aria-expanded','true');
      btn.innerHTML=icon('chevron','caret');
      const target=sec;              // capture: `sec` moves on to the next heading
      btn.onclick=()=>toggleSection(target);
      head.appendChild(btn);
      return;
    }
    if(sec)sec.appendChild(node);
  });
  box.dataset.secs='1';
  const key=NS+'-collapsed-'+cur;
  let stored=[];
  try{stored=JSON.parse(localStorage.getItem(key)||'[]')}catch(e){stored=[]}
  box.querySelectorAll('section.learn-sec').forEach((s,i)=>{if(stored.includes(i))setSection(s,false,false)});
}
function setSection(sec,open,remember){
  sec.classList.toggle('collapsed',!open);
  const b=sec.querySelector('.sec-toggle');
  if(b)b.setAttribute('aria-expanded',open?'true':'false');
  if(remember!==false){
    const all=[...document.querySelectorAll('#panel-learn section.learn-sec')];
    const idx=all.map(s=>s.classList.contains('collapsed'));
    try{localStorage.setItem(NS+'-collapsed-'+cur,JSON.stringify(idx.map((v,i)=>v?i:-1).filter(i=>i>=0)))}catch(e){}
  }
}
function toggleSection(sec){setSection(sec,sec.classList.contains('collapsed'))}
function setAllSections(open){
  document.querySelectorAll('#panel-learn section.learn-sec').forEach(s=>setSection(s,open,false));
  try{localStorage.setItem(NS+'-collapsed-'+cur,JSON.stringify(open?[]:[...document.querySelectorAll('#panel-learn section.learn-sec')].map((s,i)=>i)))}catch(e){}
  toast(open?'All sections expanded':'All sections collapsed');
}
/* Tab badges: what is behind each tab, and whether it is finished. The quiz
   badge turns green and shows the stored score once the chapter quiz is done. */
function updateTabBadges(){
  const progress=Progress.state();
  const c=CH[cur]||{},done=!!progress.done[cur],score=(progress.chapterQuiz||{})[cur];
  const set=(sel,text,cls,show)=>{
    const el=document.querySelector(sel);
    if(!el)return;
    el.textContent=text;
    el.className='tab-badge'+(cls?' '+cls:'');
    el.hidden=!show;
  };
  set('[data-badge="learn"]',done?'✓':'','done',done);
  set('[data-badge="quiz"]',score?score.pct+'%':String((c.quiz||[]).length||''),score?'done':'accent',(c.quiz||[]).length>0);
  set('[data-badge="past"]',String((c.past||[]).length||''),'accent',(c.past||[]).length>0);
}

/* ---------------- Analysis tab ---------------- */
function bankCounts(){
  let answered=0,pending=0,total=0,repeated=0;
  for(let n=1;n<=N;n++){const c=CH[n];if(!c)continue;(c.past||[]).forEach(q=>{total++;q.answer?answered++:pending++;if((q.repeats||1)>=2)repeated++})}
  return{answered,pending,total,repeated}
}
function renderAnalysis(){
  const A=window.ANALYSIS||{};const el=document.getElementById('panel-analysis');
  const progress=Progress.state();
  const b=bankCounts();
  const doneCount=Object.keys(progress.done||{}).length;
  const acc=progress.totalQ>0?Math.round(progress.correctQ/progress.totalQ*100):0;
  let masterySum=0,masteryN=0;
  for(let n=1;n<=N;n++){const cq=(progress.chapterQuiz||{})[n];if(cq){masterySum+=(cq.pct||0);masteryN++}}
  const mastery=masteryN?Math.round(masterySum/N):0;
  let h='';
  h+='<div class="an-grid">'+
    card('Chapters read',doneCount+'/'+N,'marked complete')+
    card('Quiz accuracy',acc+'%',progress.correctQ+' of '+progress.totalQ+' answered correctly')+
    card('Question bank',b.answered+'/'+b.total,'past questions with a model answer'+(b.pending?' · '+b.pending+' practice-only':''))+
    card('Repeated questions',b.repeated,'asked in 2 or more papers')+
  '</div>';
  h+='<div class="an-sec"><h3>'+icon('target')+' Chapter mastery</h3>';
  for(let n=1;n<=N;n++){
    const m=meta[n-1],cq=(progress.chapterQuiz||{})[n],done=progress.done[n];
    let pct=cq?(cq.pct||0):0;
    if(done)pct=Math.round((pct+100)/2);
    h+=bar('Ch '+n+' · '+m.t.slice(0,18)+(done?' ✓':''),pct,cq?(cq.correct+'/'+cq.total+' quiz'):'not attempted');
  }
  h+='<div class="an-btns"><button class="an-btn" onclick="APP.exportProgress()">'+icon('download')+' Export progress</button>'+
     '<button class="an-btn" onclick="APP.importProgress(\'merge\')">'+icon('upload')+' Import (merge)</button>'+
     '<button class="an-btn" onclick="APP.importProgress(\'replace\')">'+icon('upload')+' Import (replace)</button>'+
     '<button class="an-btn danger" onclick="APP.resetProgress()">'+icon('trash')+' Reset</button></div></div>';
  if(A.topics&&A.topics.length){
    h+='<div class="an-sec"><h3>'+icon('repeat')+' Most repeated topics <span class="pq-count">the top '+A.topics.length+' of '+A.total_questions+' past questions, across '+A.papers.length+' papers</span></h3>';
    A.topics.forEach(t=>{h+=topicRow(t)});
    h+='</div>';
  }
  if(A.year_distribution){
    const yrs=Object.keys(A.year_distribution),max=Math.max(...Object.values(A.year_distribution));
    h+='<div class="an-sec"><h3>'+icon('calendar')+' Year-wise distribution</h3>';
    yrs.forEach(y=>{h+=bar(y,Math.round(A.year_distribution[y]/max*100),A.year_distribution[y]+' questions')});
    h+='<p style="font-size:11.5px;color:var(--t3);margin-top:10px">Papers analysed: '+esc(A.papers.join(', '))+'. A question listed in two papers is counted in both.</p></div>';
  }
  if(A.chapters){
    h+='<div class="an-sec"><h3>'+icon('layers')+' Bank coverage per chapter</h3><div class="table-scroll"><table><thead><tr><th>Chapter</th><th class="num">Weight</th><th class="num">Bank questions</th><th class="num">On the site</th><th class="num">Answered</th></tr></thead><tbody>';
    Object.keys(A.chapters).sort((a,b2)=>a-b2).forEach(k=>{
      const c=A.chapters[k],site=CH[k]?(CH[k].past||[]).filter(q=>q.answer).length:0;
      h+='<tr><td>Ch '+k+' — '+esc(c.title)+'</td><td class="num">'+c.weight+'</td><td class="num">'+c.questions+'</td><td class="num">'+((CH[k]&&CH[k].past||[]).length)+'</td><td class="num">'+site+'</td></tr>';
    });
    h+='</tbody></table></div></div>';
  }
  if(A.strategy&&A.strategy.length){
    h+='<div class="strategy-box"><h3>'+icon('alert')+' Exam strategy notes</h3>';
    A.strategy.forEach(s=>{h+='<h4>'+esc(s.heading)+'</h4><ul>'+s.items.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>'});
    h+='</div>';
  }
  el.innerHTML=h;
}
function card(k,v,s){return '<div class="an-card"><div class="k">'+k+'</div><div class="v">'+v+'</div><div class="s">'+esc(s)+'</div></div>'}
function bar(lbl,pct,val){pct=Math.max(0,Math.min(100,pct||0));return '<div class="bar-row"><span class="lbl" title="'+esc(lbl)+'">'+esc(lbl)+'</span><span class="bar-track"><span class="bar-fill" style="width:'+pct+'%"></span></span><span class="val" title="'+esc(val)+'">'+esc(val)+'</span></div>'}
function topicsPct(t){const m=String(t).match(/\d+/g);if(!m)return 20;const v=+m[0];return Math.round(v/12*100)}
function topicRow(t){
  const ch=String(t.chapter).replace(/\D/g,'');
  return '<div class="topic-row"><span class="t-lbl"><strong>#'+t.rank+'</strong> <span class="t-ch">Ch '+ch+'</span> '+esc(t.topic)+'</span>'+
    '<span class="bar-track"><span class="bar-fill" style="width:'+topicsPct(t.times)+'%"></span></span>'+
    '<span class="t-val">'+esc(t.times)+' times</span></div>';
}

/* ---------------- Nav ---------------- */
function buildNav(){
  const progress=Progress.state();
  document.getElementById('chNav').innerHTML=meta.map(c=>{
    const done=progress.done[c.n];
    const seen=!!(progress.seen||{})[c.n];
    const state=done?' done':(seen?' progress':'');
    const score=(progress.chapterQuiz||{})[c.n];
    const stateWord=done?', completed':(seen?', in progress':'');
    // A real link, not a div with a click handler: the URL changes, Back works,
    // and middle-click / "copy link address" mean the chapter list behaves the
    // way a list of chapters should. aria-current is set only on the one you are
    // in, so a screen reader says "current page" instead of "1 of 8 buttons".
    return `<a class="nav-item${state}" data-ch="${c.n}" href="#/ch/${c.n}"${c.n===cur?' aria-current="page"':''} aria-label="Chapter ${c.n}: ${c.t}, ${c.m} marks${stateWord}"><span class="nav-num" aria-hidden="true">${done?'✓':c.n}</span><span class="nav-label">${c.t}</span><div class="nav-meta"><span class="nav-marks">${c.m}m</span>${score?`<span class="nav-quiz">${score.pct}%</span>`:''}</div></a>`;
  }).join('');
}
function load(n,opts){
  opts=opts||{};
  const progress=Progress.state();
  cur=n;const ch=CH[n],m=meta[n-1];
  if(!progress.seen)progress.seen={};
  if(!progress.seen[n]){progress.seen[n]=true;buildNav();Progress.save()}
  document.querySelectorAll('.nav-item').forEach(el=>{
    const on=+el.dataset.ch===n;
    el.classList.toggle('active',on);
    // aria-current is "the page I am on", so it is present or absent - never "false".
    if(on)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');
  });
  document.getElementById('chNo').textContent='Ch '+n;
  document.getElementById('chTi').textContent=m.t;
  document.getElementById('chBd').textContent=m.m+' marks · '+m.h+' hrs';
  switchTab(opts.tab||'learn',{silent:true});
  if(!ch){document.getElementById('panel-learn').innerHTML='<p style="color:var(--t3)">Loading…</p>';return;}
  const done=!!progress.done[n];
  const doneHtml=`<div class="ch-complete-bar"><div class="label">${done?icon('check')+' <em>Chapter completed.</em>':'Finished reading this chapter?'}</div><button class="mark-done-btn ${done?'completed':'todo'}" onclick="APP.markDone(${n})">${done?icon('check')+' Completed':'Mark as complete <span style="opacity:.7">+10 XP</span>'}</button></div>`;
  const tools='<div class="learn-tools">'+
      '<button class="an-btn" onclick="APP.sections(true)">'+icon('chevron')+' Expand all</button>'+
      '<button class="an-btn" onclick="APP.sections(false)">'+icon('chevronUp')+' Collapse all</button>'+
      '<span class="meta">'+(ch.quiz||[]).length+' quiz questions · '+(ch.past||[]).length+' past questions · '+m.h+' hrs of lectures</span>'+
    '</div>';
  document.getElementById('panel-learn').innerHTML=tools+'<div class="learn-content">'+ch.learn+doneHtml+'</div>';
  buildSections();
  Quiz.render(n,ch.quiz||[]);
  Past.render(ch.past||[]);
  enhanceContent(document.getElementById('panel-learn'));
  enhanceContent(document.getElementById('panel-past'));
  updateTabBadges();
  setDrawer(false);
  const area=document.getElementById('contentArea');
  area.scrollTop=0;
  syncFabWrap();
  // Navigating to another chapter is a page change: the person should land on
  // the new content, not stay stranded in the sidebar they clicked from.
  // Skipped on the boot load so the page does not grab focus by itself.
  if(ready&&opts.focus!==false)area.focus({preventScroll:true});
  // Loading a chapter is what addresses it, so the address bar always matches
  // what is on screen - even when the change came from a button, not a link.
  if(!opts.silent)writeRoute({tab:opts.tab||'learn',ch:n});
}
function markDone(n){
  const progress=Progress.state();
  if(progress.done[n])return;
  progress.done[n]=true;progress.xp+=10;Progress.save();Progress.updateStats();
  buildNav();load(n);toast(icon('check')+' Chapter '+n+' complete · +10 XP');
}
function switchTab(t,opts){
  document.querySelectorAll('.tab-btn').forEach(b=>{
    const on=b.dataset.tab===t;
    b.classList.toggle('active',on);
    b.setAttribute('aria-selected',on?'true':'false');
    // Roving tabindex: the five views are one stop in the tab order, and the
    // arrow keys walk along them (the ARIA tabs pattern).
    b.tabIndex=on?0:-1;
  });
  document.querySelectorAll('.tab-panel').forEach(p=>p.classList.toggle('active',p.id==='panel-'+t));
  document.getElementById('contentArea').scrollTop=0;
  /* On a narrow window the strip scrolls sideways, and its scrollbar is hidden
     (scrollbar-width:none) - so the tab you just picked can sit entirely
     off-screen with nothing to say the strip moved, and a deep link can open on
     a tab the reader never sees selected. Park the active tab in the middle.
     Measured with rects rather than offsetLeft: .tabs is not positioned, so
     offsetLeft would be relative to whichever ancestor happens to be. Inert at
     any width where the strip fits, which is every desktop window. */
  const tabBar=document.querySelector('.tabs'),tabOn=tabBar&&tabBar.querySelector('.tab-btn.active');
  if(tabBar&&tabOn&&tabBar.scrollWidth>tabBar.clientWidth){
    const b=tabBar.getBoundingClientRect(),a=tabOn.getBoundingClientRect();
    tabBar.scrollLeft+=(a.left-b.left)-(b.width-a.width)/2;
  }
  if(t==='analysis')renderAnalysis();
  if(t==='exam'&&Exam)Exam.render();
  /* Last, and after the tab's own renderer: a panel that is display:none
     measures 0 for both scrollWidth and clientWidth, so the exhibits in a panel
     are only measurable once it is the visible one - and the Analysis tables
     only exist after renderAnalysis() has drawn them. */
  syncScrollers(document.getElementById('panel-'+t));
  if(!(opts&&opts.silent))writeRoute({tab:t,ch:cur});
}
function activeTab(){
  const b=document.querySelector('.tab-btn.active');
  return (b&&b.dataset.tab)||'learn';
}

/* ---------------- The URL is the location ---------------- */
/* Every view is addressable (SM.parseRoute / SM.formatRoute in engine.js), so
   "Ch 6, the question I keep getting wrong" is a link: bookmark it, send it to
   a classmate, open it on a phone and land on the same card. Without this a
   refresh dropped you back on chapter 1, tab Learn, which is the single most
   annoying thing a study site can do.

   A navigation the user made pushes a history entry (that is what Back is for);
   the first paint replaces instead, so Back leaves the site rather than
   bouncing through #/ch/1. */
function writeRoute(route,replace){
  const h=SM.formatRoute(route);
  if(location.hash===h)return;
  if(replace&&window.history&&history.replaceState)history.replaceState(null,'',h);
  else location.hash=h;
}
/* One entry point for "show me this view", whether that came from a link, a
   button, the browser's Back or a fresh load. `fromHash` marks the last case, so
   we never write the hash back at ourselves. */
function go(route,opts){
  const fromHash=!!(opts&&opts.fromHash);
  const r=route||{};
  const tab=r.tab||'learn';
  const ch=r.ch||cur;
  if(r.ch&&r.ch!==cur)load(ch,{tab,silent:true,fromHash});
  else switchTab(tab,{silent:true});
  if(r.q!=null)openPastQuestion(r.q);
  if(!fromHash)writeRoute({tab,ch,q:r.q==null?null:r.q});
}
/* A #/q/<ch>-<i> link lands on one past question, answer revealed and flashed. */
function openPastQuestion(i){
  if(!App.Past.openOne(i))return;
  const card=document.getElementById('pq-'+i);
  if(card&&card.scrollIntoView)card.scrollIntoView({block:'center'});
  card.classList.add('mark-flash');
  setTimeout(()=>card.classList.remove('mark-flash'),2600);
}
function onHash(){
  const r=SM.parseRoute(location.hash);
  if(!r){
    // A hand-mangled hash is not an error state: put the address bar back in step
    // with the view instead of leaving a dead link on screen.
    writeRoute({tab:activeTab(),ch:cur},true);
    return;
  }
  // Our own writes also fire hashchange. Skip the route we are already showing,
  // so a tab click does not re-render the exam paper a second time behind itself.
  if(activeTab()===r.tab&&(r.ch==null||r.ch===cur)&&r.q==null)return;
  go(r,{fromHash:true});
}

/* Events */
/* One button, two jobs: on a laptop it compresses the sidebar to a rail of
   chapter numbers (remembered between visits); under 1025 px the sidebar is a
   drawer and the same button opens it. */
const appEl=document.querySelector('.app'),sideEl=document.getElementById('sidebar'),menuEl=document.getElementById('menuBtn');
const isDrawer=()=>window.matchMedia('(max-width:1024px)').matches;
function syncMenuBtn(){
  const on=isDrawer()?sideEl.classList.contains('open'):!appEl.classList.contains('rail');
  menuEl.setAttribute('aria-expanded',on?'true':'false');
  // The same button is a paperclip in a rail and a cross on a drawer, so its
  // face changes with the layout - set as markup, not text, or the icon is
  // replaced by its own name.
  const openDrawer=isDrawer()&&sideEl.classList.contains('open');
  menuEl.innerHTML=openDrawer?icon('x'):icon('menu');
}
function setRail(on,remember){
  appEl.classList.toggle('rail',on);
  menuEl.setAttribute('aria-expanded',on?'false':'true');
  menuEl.title=on?'Show the full chapter list':'Compress the chapter list';
  if(remember!==false){try{localStorage.setItem(NS+'-rail',on?'1':'0')}catch(e){}}
  syncMenuBtn();
}
/* The mobile drawer. Opening it moves focus into it, Escape closes it and hands
   focus back to the button that opened it, and the content behind it goes
   `inert` so Tab cannot wander into a page hidden under the overlay. The topbar
   stays live: the ✕ and the search box are how you get out. */
function setDrawer(open){
  if(open&&!isDrawer())return;
  sideEl.classList.toggle('open',open);
  document.getElementById('overlay').classList.toggle('show',open);
  const behind=[document.getElementById('contentArea'),document.querySelector('.tabs')];
  behind.forEach(el=>{if(el)el.inert=open});
  syncMenuBtn();
  if(open){
    const first=sideEl.querySelector('.nav-item.active')||sideEl.querySelector('.nav-item');
    if(first)first.focus();
  }
}
function closeDrawer(){
  if(!sideEl.classList.contains('open'))return false;
  setDrawer(false);
  return true;
}
menuEl.onclick=()=>{
  if(isDrawer())setDrawer(!sideEl.classList.contains('open'));
  else setRail(!appEl.classList.contains('rail'));
  syncMenuBtn();
};
document.getElementById('overlay').onclick=()=>{if(closeDrawer())menuEl.focus()};
window.addEventListener('resize',()=>{
  if(!isDrawer())closeDrawer();
  syncMenuBtn();
  // The ResizeObserver watches every exhibit already, but a browser without one
  // still has to re-decide this when the window changes.
  if(!scrollerRO)queueScrollerSync();
});
document.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'&&closeDrawer())menuEl.focus();
});
document.querySelectorAll('.tab-btn').forEach(b=>b.onclick=()=>go({tab:b.dataset.tab,ch:cur}));
/* Arrow keys move along the tab strip (automatic activation - every panel is
   cheap to draw), and Home/End jump to the ends like a listbox. */
document.querySelector('.tabs').addEventListener('keydown',ev=>{
  const btns=[...document.querySelectorAll('.tab-btn')];
  const i=btns.indexOf(document.activeElement);
  if(i<0)return;
  let j=null;
  if(ev.key==='ArrowRight')j=(i+1)%btns.length;
  else if(ev.key==='ArrowLeft')j=(i-1+btns.length)%btns.length;
  else if(ev.key==='Home')j=0;
  else if(ev.key==='End')j=btns.length-1;
  if(j===null)return;
  ev.preventDefault();
  btns[j].focus();
  btns[j].click();
});
/* Persistent jump-to-top / next-chapter affordance: navigation should not live
   only in the sidebar. */
document.getElementById('fabTop').onclick=()=>document.getElementById('contentArea').scrollTo({top:0,behavior:'smooth'});
document.getElementById('fabNext').onclick=()=>load(cur<8?cur+1:1);
/* The floating controls belong to a page you are already reading, so they
   appear once the reader has moved into the chapter and stay out of the way
   until then. At the top of a chapter they would be two circles covering the
   first paragraph to offer "go up" and "go down". */
const fabWrap=document.querySelector('.fab-wrap');
function syncFabWrap(){
  const on=document.getElementById('contentArea').scrollTop>220;
  fabWrap.classList.toggle('show',on);
}
document.getElementById('contentArea').addEventListener('scroll',syncFabWrap,{passive:true});
/* Keyboard access: the past-question headers and the quiz options are divs with
   click handlers, so give them Enter/Space support to match the buttons. (The
   chapter list no longer needs this - it is made of real links.) */
function wireKeys(){
  document.getElementById('panel-past').addEventListener('keydown',ev=>{
    const el=ev.target.closest('.pq-question');
    if(!el||!(ev.key==='Enter'||ev.key===' '))return;
    ev.preventDefault();el.click();
  });
  document.getElementById('contentArea').addEventListener('keydown',ev=>{
    const el=ev.target.closest('.q-option');
    if(!el||!(ev.key==='Enter'||ev.key===' '))return;
    ev.preventDefault();el.click();
  });
}

/* Source pages. The pages of the class notes the site's numbers were read off
   are copied in web-sized (tools/build_note_pages.py) and every citation is a
   chip carrying data-page="n2p58". One capture-phase handler covers the notes'
   own chips and the ones the past-question cards render, so adding a citation
   is markup rather than code - and capture is what stops a chip inside a
   past-question header from also toggling the question open. */
const pageDlg=document.getElementById('pageViewer'),pageImg=document.getElementById('pvImg'),
      pageTitle=document.getElementById('pvTitle'),pageOpen=document.getElementById('pvOpen');
function openPage(id){
  const p=(window.NOTE_PAGES||{})[id];
  if(!p){toast('No page "'+id+'" in the notes index');return false}
  pageImg.src=p.f;
  pageImg.hidden=false;   // the alt text is only correct once p is known
  pageImg.alt='Class notes, '+p.p+' — '+p.t;
  pageTitle.textContent=p.p+' — '+p.t;
  pageOpen.href=p.f;
  if(typeof pageDlg.showModal==='function')pageDlg.showModal();
  else pageDlg.setAttribute('open','');   // engines without <dialog>: still shown
  return true;
}
document.getElementById('pvClose').onclick=()=>pageDlg.close();
// A click on the backdrop has the dialog itself as its target, so it dismisses.
pageDlg.addEventListener('click',ev=>{if(ev.target===pageDlg)pageDlg.close()});
document.addEventListener('click',ev=>{
  const chip=ev.target.closest('[data-page]');
  if(!chip)return;
  ev.preventDefault();ev.stopPropagation();
  if(!openPage(chip.dataset.page)&&!pageDlg.open)return;
},true);

/* ---------------- The API the feature modules call back into ---------------- */
App.Shell={meta,chapters:()=>CH,cur:()=>cur,esc,shuffle,enhanceContent,toast,icon,ICONS,
  updateTabBadges,buildNav,load,switchTab,go,activeTab,setSection,renderAnalysis,bar};

/* Boot: the hash decides where you land, so a bookmark or a refresh reopens the
   view you were reading rather than chapter 1. */
let ready=false;
buildNav();Progress.updateStats();Search.build();Search.wire();wireKeys();
const opening=SM.parseRoute(location.hash);
const startCh=(opening&&opening.ch)||1,startTab=(opening&&opening.tab)||'learn';
load(startCh,{tab:startTab,silent:true});
if(opening&&opening.q!=null)openPastQuestion(opening.q);
// Replace, not push: the entry that was never addressable should not be a Back step.
writeRoute({tab:startTab,ch:startCh,q:opening?opening.q:null},true);
window.addEventListener('hashchange',onHash);
setRail(localStorage.getItem(NS+'-rail')==='1',false);
ready=true;
window.APP={load,ans:Quiz.answer,tpq:Past.toggle,markDone,pastFilter:Past.setFilter,gotoResult:Search.gotoResult,page:openPage,
  exhibit:openExhibit,closeExhibit,
  exportProgress:Progress.exportProgress,importProgress:Progress.importProgress,resetProgress:Progress.resetProgress,
  startExam:Exam&&Exam.start,revealExam:Exam&&Exam.reveal,markExam:Exam&&Exam.mark,submitExam:Exam&&Exam.submit,clearExam:Exam&&Exam.clear,
  sections:setAllSections,pastAll:Past.all,pastAllVariants:Past.allVariants,tVariants:Past.toggleVariants,tVariantAnswer:Past.toggleVariantAnswer,setRail};
})();
