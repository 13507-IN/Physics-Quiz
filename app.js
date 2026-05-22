/* PhyzLab Mechanics Engine & Interactive State Manager */

// Core Questions Database
const questions = [
    {
        id: 1,
        numberText: "Q48",
        topic: "Constant Velocity Equilibrium",
        exam: "NEET 2013",
        difficulty: "Medium",
        text: "Three blocks of masses <span class='math-sym'>m</span>, <span class='math-sym'>2m</span> and <span class='math-sym'>3m</span> are connected by massless strings and moving upwards with a constant velocity <span class='math-sym'>v</span>. What is the net force on the block of mass <span class='math-sym'>2m</span>? (<span class='math-sym'>g</span> is the acceleration due to gravity).",
        options: [
            "Zero",
            "2mg",
            "3mg",
            "6mg"
        ],
        answerIndex: 0,
        sliders: [
            { id: "mass-coeff", label: "Mass factor (m)", min: 0.5, max: 2.5, val: 1.0, step: 0.1, units: "kg", symbol: "m" },
            { id: "const-velocity", label: "Velocity (v)", min: 0.5, max: 5.0, val: 2.0, step: 0.1, units: "m/s", symbol: "v" }
        ],
        explanationHtml: `
            <div class="exp-section-title">Concept & Mechanics Breakdown</div>
            <p class="math-concept">
                This question is a classic test of your understanding of <strong>Newton's Second Law of Motion</strong>. 
                Let's recall the vector equation for a system:
            </p>
            <div class="math-block-container">
                <div class="equation-row">F<sub>net</sub> = m &middot; a</div>
                <div class="equation-label">Newton's Second Law</div>
            </div>
            <div class="derivation-grid">
                <div class="derivation-step">
                    <h5>Constant Velocity Condition</h5>
                    <p>The problem states the three blocks are moving upwards with a <strong>constant velocity</strong> (<span class="math-sym">v</span>).</p>
                    <p>Constant velocity means acceleration (<span class="math-sym">a</span>) is exactly: <span class="math-sym">a = 0</span>.</p>
                </div>
                <div class="derivation-step">
                    <h5>Net Force Evaluation</h5>
                    <p>For the block of mass <span class="math-sym">2m</span>, substituting <span class="math-sym">a = 0</span> into Newton's Second Law yields:</p>
                    <p class="math-sym-purple">F<sub>net</sub> = (2m) &middot; (0) = 0</p>
                </div>
            </div>
            <p style="margin-top: 1rem;">
                Even though tension pulls upwards and gravity pulls downwards, these forces perfectly balance out to yield a <strong>net force of zero</strong>.
            </p>
        `,
        initSvg: function(container, fbdVisible) {
            container.innerHTML = `
                <svg width="100%" height="100%" viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" class="${fbdVisible ? '' : 'fbd-hidden'}">
                    <!-- Ceiling -->
                    <line x1="150" y1="20" x2="250" y2="20" stroke="var(--text-secondary)" stroke-width="4" stroke-linecap="round"/>
                    
                    <!-- Pulling String/Arrow -->
                    <line x1="200" y1="20" x2="200" y2="60" stroke="var(--text-primary)" stroke-width="2" id="pull-string"/>
                    <path d="M 200 30 L 195 40 L 205 40 Z" fill="var(--accent-purple)" id="pull-arrow"/>

                    <g id="blocks-group">
                        <!-- Block 1 (m) -->
                        <rect x="185" y="60" width="30" height="30" fill="rgba(59, 130, 246, 0.2)" stroke="var(--accent-blue)" stroke-width="2" rx="4" class="sim-block" id="block-m"/>
                        <text x="200" y="78" fill="var(--text-primary)" font-weight="700" font-size="12" text-anchor="middle" font-family="var(--font-sans)" id="txt-m">m</text>

                        <!-- String 1-2 -->
                        <line x1="200" y1="90" x2="200" y2="130" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="4 2"/>

                        <!-- Block 2 (2m) -->
                        <rect x="180" y="130" width="40" height="40" fill="rgba(139, 92, 246, 0.2)" stroke="var(--accent-purple)" stroke-width="2" rx="4" class="sim-block" id="block-2m"/>
                        <text x="200" y="154" fill="var(--text-primary)" font-weight="700" font-size="12" text-anchor="middle" font-family="var(--font-sans)" id="txt-2m">2m</text>

                        <!-- String 2-3 -->
                        <line x1="200" y1="170" x2="200" y2="210" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="4 2"/>

                        <!-- Block 3 (3m) -->
                        <rect x="175" y="210" width="50" height="50" fill="rgba(245, 158, 11, 0.2)" stroke="var(--state-warning)" stroke-width="2" rx="4" class="sim-block" id="block-3m"/>
                        <text x="200" y="240" fill="var(--text-primary)" font-weight="700" font-size="12" text-anchor="middle" font-family="var(--font-sans)" id="txt-3m">3m</text>
                    </g>

                    <!-- Force Vectors (FBD) on 2m Block -->
                    <g class="vector-arrow-fbd" id="fbd-vectors">
                        <!-- Tension Upwards T12 -->
                        <line x1="160" y1="150" x2="160" y2="90" stroke="var(--state-success)" stroke-width="3" marker-end="url(#arrow-success)"/>
                        <text x="145" y="110" fill="var(--state-success)" font-weight="700" font-size="11" font-family="var(--font-mono)">T₁</text>

                        <!-- Gravity 2mg -->
                        <line x1="160" y1="150" x2="160" y2="190" stroke="var(--state-error)" stroke-width="3" marker-end="url(#arrow-error)"/>
                        <text x="130" y="185" fill="var(--state-error)" font-weight="700" font-size="11" font-family="var(--font-mono)">2mg</text>

                        <!-- Tension Downwards T23 -->
                        <line x1="160" y1="150" x2="160" y2="210" stroke="var(--accent-blue)" stroke-width="3" marker-end="url(#arrow-blue)"/>
                        <text x="145" y="208" fill="var(--accent-blue)" font-weight="700" font-size="11" font-family="var(--font-mono)">T₂</text>
                    </g>

                    <!-- Dynamic HUD Stats -->
                    <rect x="10" y="20" width="130" height="70" fill="rgba(0,0,0,0.4)" rx="6" stroke="var(--border-glass)"/>
                    <text x="20" y="40" fill="var(--text-secondary)" font-size="11" font-family="var(--font-sans)">Net Force F_net:</text>
                    <text x="20" y="60" fill="var(--state-success)" font-weight="700" font-size="16" font-family="var(--font-mono)">0.00 N</text>
                    <text x="20" y="78" fill="var(--text-muted)" font-size="9" font-family="var(--font-sans)">Acceleration a = 0</text>

                    <!-- Markers Definitions -->
                    <defs>
                        <marker id="arrow-success" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-success)" />
                        </marker>
                        <marker id="arrow-error" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-error)" />
                        </marker>
                        <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-blue)" />
                        </marker>
                    </defs>
                </svg>
            `;
        },
        updatePhysics: function(values) {
            const m = parseFloat(values["mass-coeff"]);
            const v = parseFloat(values["const-velocity"]);
            
            // Recalculate forces for display
            const g = 10;
            const tension23 = 3 * m * g; // Tension holding 3m
            const tension12 = 5 * m * g; // Tension holding 2m and 3m
            const gravity2m = 2 * m * g;
            
            // Adjust SVG element texts
            document.getElementById("txt-m").textContent = `${m.toFixed(1)}m`;
            document.getElementById("txt-2m").textContent = `${(2 * m).toFixed(1)}m`;
            document.getElementById("txt-3m").textContent = `${(3 * m).toFixed(1)}m`;
            
            // Calculate FBD arrow scaling
            const fbd = document.getElementById("fbd-vectors");
            if (fbd) {
                const arrows = fbd.querySelectorAll("line");
                const labels = fbd.querySelectorAll("text");
                
                // Scale Upward T1 (Tension 12)
                const lenT1 = Math.min(100, Math.max(30, tension12 * 1.5));
                arrows[0].setAttribute("x2", "160");
                arrows[0].setAttribute("y2", (150 - lenT1).toString());
                labels[0].setAttribute("y", (145 - lenT1).toString());
                labels[0].textContent = `T₁ = ${(tension12).toFixed(1)} N`;

                // Scale Downward Gravity (2mg)
                const lenG = Math.min(80, Math.max(20, gravity2m * 1.5));
                arrows[1].setAttribute("x2", "160");
                arrows[1].setAttribute("y2", (150 + lenG).toString());
                labels[1].setAttribute("y", (165 + lenG).toString());
                labels[1].textContent = `W₂ = ${(gravity2m).toFixed(1)} N`;

                // Scale Downward T2 (Tension 23)
                const lenT2 = Math.min(90, Math.max(25, tension23 * 1.5));
                arrows[2].setAttribute("x2", "160");
                arrows[2].setAttribute("y2", (150 + lenT2).toString());
                labels[2].setAttribute("y", (185 + lenT2).toString());
                labels[2].textContent = `T₂ = ${(tension23).toFixed(1)} N`;
            }
        },
        animate: function(values, isPlaying, tickCallback) {
            let offset = 0;
            const velocity = parseFloat(values["const-velocity"]);
            
            const group = document.getElementById("blocks-group");
            if (!group) return null;
            
            let frameId = null;
            const run = () => {
                offset -= velocity * 0.4;
                if (offset < -120) offset = 40; // wrap around
                group.setAttribute("transform", `translate(0, ${offset})`);
                
                // Adjust strings
                const fbd = document.getElementById("fbd-vectors");
                if (fbd) fbd.setAttribute("transform", `translate(0, ${offset})`);
                
                frameId = requestAnimationFrame(run);
            };
            
            if (isPlaying) {
                run();
            }
            return {
                stop: () => {
                    cancelAnimationFrame(frameId);
                    if (group) group.setAttribute("transform", "translate(0, 0)");
                    const fbd = document.getElementById("fbd-vectors");
                    if (fbd) fbd.setAttribute("transform", "translate(0, 0)");
                }
            };
        }
    },
    {
        id: 2,
        numberText: "Q49",
        topic: "Friction on Inclined Plane",
        exam: "NEET 2013",
        difficulty: "Hard",
        text: "The upper half of an inclined plane of inclination <span class='math-sym'>&theta;</span> is perfectly smooth while the lower half is rough. A block starting from rest at the top of the plane will again come to rest at the bottom, if the coefficient of friction <span class='math-sym'>&mu;</span> between the block and the lower half of the plane is given by:",
        options: [
            "&mu; = 1 / tan &theta;",
            "&mu; = 2 / tan &theta;",
            "&mu; = 2 tan &theta;",
            "&mu; = tan &theta;"
        ],
        answerIndex: 2,
        sliders: [
            { id: "incline-angle", label: "Inclination Angle (θ)", min: 15, max: 75, val: 30, step: 1, units: "°", symbol: "θ" },
            { id: "incline-friction", label: "Friction coeff (μ)", min: 0.0, max: 2.0, val: 1.15, step: 0.05, units: "", symbol: "μ" }
        ],
        explanationHtml: `
            <div class="exp-section-title">Concept & Mechanics Breakdown</div>
            <p class="math-concept">
                This dynamic setup is beautifully explained using the <strong>Work-Energy Theorem</strong>:
            </p>
            <div class="math-block-container">
                <div class="equation-row">W<sub>net</sub> = &Delta;K = K<sub>final</sub> - K<sub>initial</sub></div>
                <div class="equation-label">Work-Energy Theorem</div>
            </div>
            <p>
                The block starts from rest at the top (<span class="math-sym">K<sub>initial</sub> = 0</span>) and finishes at rest at the bottom (<span class="math-sym">K<sub>final</sub> = 0</span>). Therefore:
            </p>
            <div class="math-block-container">
                <div class="equation-row">W<sub>gravity</sub> + W<sub>friction</sub> = 0</div>
            </div>
            
            <div class="derivation-grid">
                <div class="derivation-step">
                    <h5>Work done by Gravity</h5>
                    <p>Gravity acts down the plane along the entire length <span class="math-sym">L</span>:</p>
                    <p class="math-sym-purple">W<sub>g</sub> = (m &middot; g &middot; sin&theta;) &middot; L</p>
                </div>
                <div class="derivation-step">
                    <h5>Work done by Friction</h5>
                    <p>Friction only acts along the lower rough half <span class="math-sym">L/2</span>:</p>
                    <p class="math-sym-purple">W<sub>f</sub> = -f<sub>k</sub> &middot; (L / 2) = -(&mu; &middot; m &middot; g &middot; cos&theta;) &middot; (L / 2)</p>
                </div>
            </div>
            
            <p style="margin-top: 1rem;">
                Equating the magnitudes of gravity and friction work yields the final coefficient equation:
            </p>
            <div class="math-block-container">
                <div class="equation-row">
                    m &middot; g &middot; sin&theta; &middot; L = &mu; &middot; m &middot; g &middot; cos&theta; &middot; 
                    <span class="math-fraction">
                        <span class="fraction-num">L</span>
                        <span class="fraction-den">2</span>
                    </span>
                </div>
                <div class="equation-row" style="margin-top: 0.5rem; color: var(--state-success);">
                    sin&theta; = 
                    <span class="math-fraction">
                        <span class="fraction-num">&mu;</span>
                        <span class="fraction-den">2</span>
                    </span>
                    &middot; cos&theta; &rArr; &mu; = 2 tan&theta;
                </div>
            </div>
        `,
        initSvg: function(container, fbdVisible) {
            container.innerHTML = `
                <svg width="100%" height="100%" viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" id="svg-q49" class="${fbdVisible ? '' : 'fbd-hidden'}">
                    <!-- Ground base -->
                    <line x1="30" y1="260" x2="370" y2="260" stroke="var(--text-secondary)" stroke-width="3"/>
                    
                    <!-- Triangle Wedge group, dynamically generated -->
                    <g id="wedge-group">
                        <path d="M 50 260 L 350 260 L 350 100 Z" fill="rgba(255,255,255,0.03)" stroke="var(--text-muted)" stroke-width="2" id="wedge-path"/>
                        
                        <!-- Smooth upper half -->
                        <line x1="50" y1="260" x2="200" y2="180" stroke="var(--accent-blue)" stroke-width="5" id="plane-smooth" stroke-linecap="round"/>
                        
                        <!-- Rough lower half with pattern -->
                        <line x1="200" y1="180" x2="350" y2="100" stroke="var(--state-warning)" stroke-width="5" id="plane-rough" stroke-dasharray="6 3" stroke-linecap="round"/>
                    </g>
                    
                    <!-- Block and force group, translated along inclined angle -->
                    <g id="sliding-block-group" transform="translate(140, 212)">
                        <!-- Rotated mass block -->
                        <g id="rotated-elements" transform="rotate(-28)">
                            <rect x="-15" y="-30" width="30" height="30" fill="rgba(139, 92, 246, 0.3)" stroke="var(--accent-purple)" stroke-width="2" rx="3"/>
                            <text x="0" y="-10" fill="var(--text-primary)" font-weight="700" font-size="10" text-anchor="middle" font-family="var(--font-sans)">m</text>
                            
                            <!-- FBD Vectors (Centered at mass core: 0, -15) -->
                            <g class="vector-arrow-fbd">
                                <!-- Normal Force R -->
                                <line x1="0" y1="-15" x2="0" y2="-65" stroke="var(--state-success)" stroke-width="2.5" marker-end="url(#arrow-success)"/>
                                <text x="5" y="-55" fill="var(--state-success)" font-weight="700" font-size="10" font-family="var(--font-mono)">R</text>

                                <!-- Gravity component Perpendicular mg cos(theta) -->
                                <line x1="0" y1="-15" x2="0" y2="25" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="3 2" marker-end="url(#arrow-muted)"/>
                                <text x="5" y="20" fill="var(--text-muted)" font-weight="600" font-size="8" font-family="var(--font-mono)">mg cosθ</text>

                                <!-- Gravity component Parallel mg sin(theta) -->
                                <line x1="0" y1="-15" x2="-45" y2="-15" stroke="var(--accent-blue)" stroke-width="2" marker-end="url(#arrow-blue)"/>
                                <text x="-40" y="-23" fill="var(--accent-blue)" font-weight="600" font-size="8" font-family="var(--font-mono)">mg sinθ</text>

                                <!-- Friction force F -->
                                <line x1="0" y1="-15" x2="40" y2="-15" stroke="var(--state-error)" stroke-width="2" id="vec-friction" marker-end="url(#arrow-error)"/>
                                <text x="25" y="-23" fill="var(--state-error)" font-weight="700" font-size="9" font-family="var(--font-mono)" id="lbl-friction">f</text>
                            </g>
                        </g>
                        
                        <!-- True Gravity straight down from core -->
                        <g class="vector-arrow-fbd" transform="rotate(0)">
                            <line x1="0" y1="-15" x2="0" y2="35" stroke="var(--state-error)" stroke-width="2.5" marker-end="url(#arrow-error)"/>
                            <text x="8" y="25" fill="var(--state-error)" font-weight="700" font-size="10" font-family="var(--font-mono)">mg</text>
                        </g>
                    </g>
                    
                    <!-- Angle Arc -->
                    <path d="M 90 260 A 40 40 0 0 0 85 242" fill="none" stroke="var(--accent-purple)" stroke-width="2" id="angle-arc"/>
                    <text x="100" y="252" fill="var(--accent-purple)" font-weight="700" font-size="12" font-family="var(--font-mono)" id="lbl-theta">θ = 28°</text>

                    <!-- Real-Time HUD readout -->
                    <rect x="250" y="20" width="130" height="75" fill="rgba(0,0,0,0.4)" rx="6" stroke="var(--border-glass)"/>
                    <text x="260" y="38" fill="var(--text-secondary)" font-size="10" font-family="var(--font-sans)">Requirement (2 tanθ):</text>
                    <text x="260" y="56" fill="var(--accent-purple)" font-weight="700" font-size="14" font-family="var(--font-mono)" id="hud-req">1.06</text>
                    <text x="260" y="72" fill="var(--text-muted)" font-size="9" font-family="var(--font-sans)">Status: <span id="hud-status" style="font-weight:700;">Slowing</span></text>

                    <!-- Markers Definitions -->
                    <defs>
                        <marker id="arrow-success" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-success)" />
                        </marker>
                        <marker id="arrow-error" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-error)" />
                        </marker>
                        <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-blue)" />
                        </marker>
                        <marker id="arrow-muted" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--text-muted)" />
                        </marker>
                    </defs>
                </svg>
            `;
        },
        updatePhysics: function(values) {
            const angle = parseInt(values["incline-angle"]);
            const mu = parseFloat(values["incline-friction"]);
            
            const rad = angle * Math.PI / 180;
            const requiredMu = 2 * Math.tan(rad);
            
            // Adjust Wedge vertices dynamically based on angle
            const baseStartX = 50;
            const baseWidth = 300;
            const baseEndX = baseStartX + baseWidth;
            const baseY = 260;
            
            // Height determined by angle
            const wedgeHeight = baseWidth * Math.tan(rad);
            // Cap height to fit viewport
            const scaleFactor = Math.min(1.0, 150 / wedgeHeight);
            const activeHeight = wedgeHeight * scaleFactor;
            const activeWidth = baseWidth * scaleFactor;
            
            const endX = baseStartX + activeWidth;
            const topY = baseY - activeHeight;
            
            const wedgePath = document.getElementById("wedge-path");
            if (wedgePath) {
                wedgePath.setAttribute("d", `M ${baseStartX} ${baseY} L ${endX} ${baseY} L ${endX} ${topY} Z`);
            }
            
            // Set dynamic divider point
            const midX = baseStartX + activeWidth * 0.5;
            const midY = baseY - activeHeight * 0.5;
            
            const smoothHalf = document.getElementById("plane-smooth");
            if (smoothHalf) {
                smoothHalf.setAttribute("x1", endX.toString());
                smoothHalf.setAttribute("y1", topY.toString());
                smoothHalf.setAttribute("x2", midX.toString());
                smoothHalf.setAttribute("y2", midY.toString());
            }
            
            const roughHalf = document.getElementById("plane-rough");
            if (roughHalf) {
                roughHalf.setAttribute("x1", midX.toString());
                roughHalf.setAttribute("y1", midY.toString());
                roughHalf.setAttribute("x2", baseStartX.toString());
                roughHalf.setAttribute("y2", baseY.toString());
                roughHalf.setAttribute("stroke-dasharray", `${4 + mu * 4} 3`); // Increase friction rough strokes
            }
            
            // Re-rotate the elements on the block relative to slope
            const rotatedGroup = document.getElementById("rotated-elements");
            if (rotatedGroup) {
                rotatedGroup.setAttribute("transform", `rotate(${-angle})`);
            }
            
            // Position block at rest initially at the top
            const blockGroup = document.getElementById("sliding-block-group");
            if (blockGroup) {
                blockGroup.setAttribute("transform", `translate(${endX}, ${topY})`);
            }
            
            // Modify arc path
            const angleArc = document.getElementById("angle-arc");
            if (angleArc) {
                // Arc showing theta
                const arcRad = 35;
                const arcEndX = baseStartX + arcRad * Math.cos(rad);
                const arcEndY = baseY - arcRad * Math.sin(rad);
                angleArc.setAttribute("d", `M ${baseStartX + arcRad} ${baseY} A ${arcRad} ${arcRad} 0 0 0 ${arcEndX} ${arcEndY}`);
            }
            
            // Labels
            document.getElementById("lbl-theta").textContent = `θ = ${angle}°`;
            document.getElementById("hud-req").textContent = `μ = ${requiredMu.toFixed(2)}`;
            
            const hudStatus = document.getElementById("hud-status");
            const vecFriction = document.getElementById("vec-friction");
            const lblFriction = document.getElementById("lbl-friction");
            
            if (mu.toFixed(2) === requiredMu.toFixed(2)) {
                hudStatus.textContent = "Stops exactly!";
                hudStatus.style.color = "var(--state-success)";
            } else if (mu > requiredMu) {
                hudStatus.textContent = "Stops early";
                hudStatus.style.color = "var(--accent-purple)";
            } else {
                hudStatus.textContent = "Slides off!";
                hudStatus.style.color = "var(--state-error)";
            }
            
            // Handle friction vector in static condition
            if (vecFriction && lblFriction) {
                if (mu <= 0.05) {
                    vecFriction.setAttribute("x2", "0");
                    lblFriction.style.opacity = "0";
                } else {
                    const arrowLen = Math.min(65, Math.max(15, mu * 30));
                    vecFriction.setAttribute("x2", arrowLen.toString());
                    lblFriction.style.opacity = "1";
                    lblFriction.setAttribute("x", (arrowLen / 2 + 5).toString());
                    lblFriction.textContent = `f = ${mu.toFixed(2)}R`;
                }
            }
        },
        animate: function(values, isPlaying, tickCallback) {
            const angle = parseInt(values["incline-angle"]);
            const mu = parseFloat(values["incline-friction"]);
            
            const rad = angle * Math.PI / 180;
            const requiredMu = 2 * Math.tan(rad);
            
            const baseStartX = 50;
            const baseWidth = 300;
            const baseY = 260;
            
            const wedgeHeight = baseWidth * Math.tan(rad);
            const scaleFactor = Math.min(1.0, 150 / wedgeHeight);
            const activeHeight = wedgeHeight * scaleFactor;
            const activeWidth = baseWidth * scaleFactor;
            
            const startX = baseStartX + activeWidth;
            const startY = baseY - activeHeight;
            
            const totalLen = Math.sqrt(activeWidth * activeWidth + activeHeight * activeHeight);
            const blockGroup = document.getElementById("sliding-block-group");
            const vecFriction = document.getElementById("vec-friction");
            
            if (!blockGroup) return null;
            
            let frameId = null;
            let startTime = null;
            
            // Mechanics Equations
            const g = 9.81 * 80; // Scale gravity for visualization speed
            const sin = Math.sin(rad);
            const cos = Math.cos(rad);
            
            // Smooth half acceleration
            const acc1 = g * sin; 
            // Rough half acceleration/deceleration
            const acc2 = g * (sin - mu * cos);
            
            // Length of half incline
            const L_half = totalLen / 2;
            
            // Time to travel smooth half: L_half = 0.5 * acc1 * t1^2
            const t1 = Math.sqrt(2 * L_half / acc1);
            const v_mid = acc1 * t1;
            
            // Analyze lower rough half
            let t2 = 0;
            let distanceStopped = 0;
            let isStoppingBeforeEnd = false;
            
            if (acc2 < 0) {
                // Decelerates on lower half
                // Speed is v_mid, deceleration is -acc2
                // Time to come to rest: 0 = v_mid + acc2 * t2 => t2 = -v_mid / acc2
                t2 = -v_mid / acc2;
                // Distance travelled before coming to rest: v^2 - u^2 = 2as => 0 - v_mid^2 = 2 * acc2 * s => s = -v_mid^2 / (2 * acc2)
                distanceStopped = -(v_mid * v_mid) / (2 * acc2);
                if (distanceStopped <= L_half) {
                    isStoppingBeforeEnd = true;
                }
            }
            
            const run = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const elapsed = (timestamp - startTime) / 1000; // in seconds
                
                let curPos = 0;
                let activeFriction = false;
                
                if (elapsed <= t1) {
                    // Smooth Half: Uniform acceleration
                    curPos = 0.5 * acc1 * elapsed * elapsed;
                } else {
                    // Rough Half
                    activeFriction = true;
                    const elapsed2 = elapsed - t1;
                    
                    if (isStoppingBeforeEnd) {
                        // Comes to rest before reaching bottom
                        if (elapsed2 >= t2) {
                            curPos = L_half + distanceStopped;
                        } else {
                            curPos = L_half + (v_mid * elapsed2 + 0.5 * acc2 * elapsed2 * elapsed2);
                        }
                    } else {
                        // Slides off bottom or slows down but finishes plane
                        // Time to reach bottom: L_half = v_mid * t_bottom + 0.5 * acc2 * t_bottom^2
                        // Solve quadratic: 0.5*acc2*t^2 + v_mid*t - L_half = 0
                        let t_bottom = 0;
                        if (Math.abs(acc2) < 0.001) {
                            t_bottom = L_half / v_mid;
                        } else {
                            const disc = v_mid*v_mid + 2*acc2*L_half;
                            t_bottom = (-v_mid + Math.sqrt(disc)) / acc2;
                        }
                        
                        if (elapsed2 >= t_bottom) {
                            curPos = totalLen;
                        } else {
                            curPos = L_half + (v_mid * elapsed2 + 0.5 * acc2 * elapsed2 * elapsed2);
                        }
                    }
                }
                
                // Keep inside bounds
                curPos = Math.min(totalLen, curPos);
                
                // Calculate current coordinates
                const curX = startX - curPos * cos;
                const curY = startY + curPos * sin;
                
                blockGroup.setAttribute("transform", `translate(${curX}, ${curY})`);
                
                // Toggle friction arrow display on rough half
                if (vecFriction) {
                    vecFriction.style.opacity = activeFriction ? "1" : "0";
                }
                
                frameId = requestAnimationFrame(run);
            };
            
            if (isPlaying) {
                run(performance.now());
            }
            return {
                stop: () => {
                    cancelAnimationFrame(frameId);
                    if (blockGroup) {
                        blockGroup.setAttribute("transform", `translate(${startX}, ${startY})`);
                    }
                    if (vecFriction) vecFriction.style.opacity = "1";
                }
            };
        }
    },
    {
        id: 3,
        numberText: "Q50",
        topic: "Pseudo Forces & Friction Limit",
        exam: "CBSE AIPMT 2010",
        difficulty: "Medium",
        text: "A block of mass <span class='math-sym'>m</span> is in contact with the cart <span class='math-sym'>C</span>. The coefficient of static friction between the block and the cart is <span class='math-sym'>&mu;</span>. The acceleration <span class='math-sym'>&alpha;</span> of the cart that will prevent the block from falling satisfies:",
        options: [
            "&alpha; > mg / &mu;",
            "&alpha; > g / (&mu; m)",
            "&alpha; &ge; g / &mu;",
            "&alpha; < g / &mu;"
        ],
        answerIndex: 2,
        sliders: [
            { id: "cart-accel", label: "Cart Accel (α)", min: 0, max: 25, val: 12, step: 0.5, units: "m/s²", symbol: "α" },
            { id: "cart-friction", label: "Friction Coeff (μ)", min: 0.1, max: 1.0, val: 0.5, step: 0.05, units: "", symbol: "μ" }
        ],
        explanationHtml: `
            <div class="exp-section-title">Concept & Mechanics Breakdown</div>
            <p class="math-concept">
                To solve this, analyze the forces acting on the block in the <strong>accelerating frame</strong> of reference of the cart (a non-inertial reference frame):
            </p>
            
            <div class="math-block-container">
                <div class="equation-row">F<sub>pseudo</sub> = m &middot; &alpha;</div>
                <div class="equation-label">Pseudo Force pushing Block against vertical wall</div>
            </div>
            
            <div class="derivation-grid">
                <div class="derivation-step">
                    <h5>Normal Force from Cart</h5>
                    <p>The cart presses back against the block with a normal force <span class="math-sym">R</span> equal to the pseudo force:</p>
                    <p class="math-sym-purple">R = m &middot; &alpha;</p>
                </div>
                <div class="derivation-step">
                    <h5>Frictional Holding Limit</h5>
                    <p>The maximum static friction supporting the block vertically is:</p>
                    <p class="math-sym-purple">f<sub>limit</sub> = &mu; &middot; R = &mu; &middot; m &middot; &alpha;</p>
                </div>
            </div>

            <p style="margin-top: 1rem;">
                For the block <strong>not to fall</strong>, the upward frictional force must be greater than or equal to gravity (<span class="math-sym">m &middot; g</span>):
            </p>
            
            <div class="math-block-container">
                <div class="equation-row">f<sub>limit</sub> &ge; m &middot; g</div>
                <div class="equation-row" style="margin-top: 0.5rem; color: var(--state-success);">
                    &mu; &middot; m &middot; &alpha; &ge; m &middot; g &rArr; &alpha; &ge; 
                    <span class="math-fraction">
                        <span class="fraction-num">g</span>
                        <span class="fraction-den">&mu;</span>
                    </span>
                </div>
            </div>
        `,
        initSvg: function(container, fbdVisible) {
            container.innerHTML = `
                <svg width="100%" height="100%" viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" class="${fbdVisible ? '' : 'fbd-hidden'}">
                    <!-- Ground base -->
                    <line x1="20" y1="240" x2="380" y2="240" stroke="var(--text-secondary)" stroke-width="3"/>

                    <g id="cart-system-group" transform="translate(0, 0)">
                        <!-- Cart Body -->
                        <rect x="70" y="110" width="140" height="80" fill="rgba(59, 130, 246, 0.15)" stroke="var(--accent-blue)" stroke-width="2.5" rx="6" id="cart-rect"/>
                        <text x="140" y="155" fill="var(--accent-blue)" font-weight="800" font-size="20" text-anchor="middle" font-family="var(--font-sans)">C</text>

                        <!-- Cart Wheels -->
                        <circle cx="100" cy="210" r="18" fill="var(--bg-base)" stroke="var(--text-secondary)" stroke-width="3"/>
                        <circle cx="100" cy="210" r="6" fill="var(--text-primary)"/>
                        <circle cx="180" cy="210" r="18" fill="var(--bg-base)" stroke="var(--text-secondary)" stroke-width="3"/>
                        <circle cx="180" cy="210" r="6" fill="var(--text-primary)"/>

                        <!-- Block pressed against cart front vertical wall -->
                        <g id="hanging-block-group" transform="translate(210, 130)">
                            <rect x="0" y="0" width="30" height="45" fill="rgba(139, 92, 246, 0.3)" stroke="var(--accent-purple)" stroke-width="2" rx="3" id="block-m-rect"/>
                            <text x="15" y="27" fill="var(--text-primary)" font-weight="700" font-size="12" text-anchor="middle" font-family="var(--font-sans)">m</text>

                            <!-- FBD Vectors -->
                            <g class="vector-arrow-fbd">
                                <!-- Pseudo force vector -->
                                <line x1="15" y1="22" x2="-35" y2="22" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="3 2" marker-end="url(#arrow-muted)"/>
                                <text x="-32" y="14" fill="var(--text-muted)" font-weight="700" font-size="8" font-family="var(--font-mono)">ma</text>

                                <!-- Normal force vector R -->
                                <line x1="15" y1="22" x2="65" y2="22" stroke="var(--state-success)" stroke-width="2.5" marker-end="url(#arrow-success)"/>
                                <text x="50" y="14" fill="var(--state-success)" font-weight="700" font-size="9" font-family="var(--font-mono)">R</text>

                                <!-- Gravity force mg -->
                                <line x1="15" y1="22" x2="15" y2="72" stroke="var(--state-error)" stroke-width="2" marker-end="url(#arrow-error)"/>
                                <text x="22" y="65" fill="var(--state-error)" font-weight="700" font-size="9" font-family="var(--font-mono)">mg</text>

                                <!-- Static Friction force f_s -->
                                <line x1="15" y1="22" x2="15" y2="-28" stroke="var(--state-success)" stroke-width="2.5" id="vec-holding-friction" marker-end="url(#arrow-success)"/>
                                <text x="22" y="-18" fill="var(--state-success)" font-weight="700" font-size="9" font-family="var(--font-mono)" id="lbl-holding-friction">f_s</text>
                            </g>
                        </g>
                    </g>
                    
                    <!-- Cart acceleration arrow -->
                    <line x1="80" y1="70" x2="190" y2="70" stroke="var(--accent-purple)" stroke-width="3" marker-end="url(#arrow-purple)"/>
                    <text x="135" y="60" fill="var(--accent-purple)" font-weight="700" font-size="12" text-anchor="middle" font-family="var(--font-mono)" id="lbl-alpha">a = 12.0 m/s²</text>

                    <!-- Real-Time HUD readout -->
                    <rect x="250" y="20" width="130" height="75" fill="rgba(0,0,0,0.4)" rx="6" stroke="var(--border-glass)"/>
                    <text x="260" y="38" fill="var(--text-secondary)" font-size="10" font-family="var(--font-sans)">Req. Accel (g/μ):</text>
                    <text x="260" y="56" fill="var(--accent-purple)" font-weight="700" font-size="14" font-family="var(--font-mono)" id="hud-acc-req">20.00</text>
                    <text x="260" y="72" fill="var(--text-muted)" font-size="9" font-family="var(--font-sans)">Status: <span id="hud-slip-status" style="font-weight:700;">Sliding</span></text>

                    <!-- Markers Definitions -->
                    <defs>
                        <marker id="arrow-success" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-success)" />
                        </marker>
                        <marker id="arrow-error" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-error)" />
                        </marker>
                        <marker id="arrow-purple" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-purple)" />
                        </marker>
                        <marker id="arrow-muted" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--text-muted)" />
                        </marker>
                    </defs>
                </svg>
            `;
        },
        updatePhysics: function(values) {
            const alpha = parseFloat(values["cart-accel"]);
            const mu = parseFloat(values["cart-friction"]);
            
            const g = 10;
            const reqAlpha = g / mu;
            
            document.getElementById("lbl-alpha").textContent = `α = ${alpha.toFixed(1)} m/s²`;
            document.getElementById("hud-acc-req").textContent = `${reqAlpha.toFixed(1)} m/s²`;
            
            const statusText = document.getElementById("hud-slip-status");
            const fVec = document.getElementById("vec-holding-friction");
            const fLbl = document.getElementById("lbl-holding-friction");
            
            const isHeld = alpha >= reqAlpha;
            
            if (isHeld) {
                statusText.textContent = "Supported";
                statusText.style.color = "var(--state-success)";
                
                // Static Friction perfectly offsets gravity
                if (fVec) {
                    fVec.setAttribute("y2", "-28"); // constant length matching gravity
                    fVec.setAttribute("stroke", "var(--state-success)");
                }
                if (fLbl) {
                    fLbl.textContent = "f_s = mg";
                    fLbl.setAttribute("fill", "var(--state-success)");
                }
            } else {
                statusText.textContent = "Falls down!";
                statusText.style.color = "var(--state-error)";
                
                // Frictional force is at its maximum limit, which is less than gravity
                const arrowLen = Math.min(50, Math.max(10, alpha * mu * 5));
                if (fVec) {
                    fVec.setAttribute("y2", (22 - arrowLen).toString());
                    fVec.setAttribute("stroke", "var(--state-error)");
                }
                if (fLbl) {
                    fLbl.textContent = `f_limit`;
                    fLbl.setAttribute("fill", "var(--state-error)");
                }
            }
        },
        animate: function(values, isPlaying, tickCallback) {
            const alpha = parseFloat(values["cart-accel"]);
            const mu = parseFloat(values["cart-friction"]);
            
            const g = 10.0;
            const reqAlpha = g / mu;
            const isHeld = alpha >= reqAlpha;
            
            const cartGroup = document.getElementById("cart-system-group");
            const blockObj = document.getElementById("hanging-block-group");
            
            if (!cartGroup || !blockObj) return null;
            
            let frameId = null;
            let posX = 0;
            let posY = 130; // initial relative height
            let speedY = 0;
            
            const run = () => {
                // Cart rolls right
                posX += 2.0;
                if (posX > 180) posX = -120; // wrap around
                cartGroup.setAttribute("transform", `translate(${posX}, 0)`);
                
                // Fall mechanics
                if (!isHeld) {
                    // Accelerates downwards relative to cart
                    const fallingAcc = (g - mu * alpha) * 0.15; // Scaled acceleration
                    speedY += fallingAcc;
                    posY += speedY;
                    
                    if (posY > 200) {
                        // Fell off bottom, wrap back
                        posY = 130;
                        speedY = 0;
                    }
                    blockObj.setAttribute("transform", `translate(210, ${posY})`);
                } else {
                    // Stays stuck to cart
                    posY = 130;
                    blockObj.setAttribute("transform", "translate(210, 130)");
                }
                
                frameId = requestAnimationFrame(run);
            };
            
            if (isPlaying) {
                run();
            }
            return {
                stop: () => {
                    cancelAnimationFrame(frameId);
                    if (cartGroup) cartGroup.setAttribute("transform", "translate(0, 0)");
                    if (blockObj) blockObj.setAttribute("transform", "translate(210, 130)");
                }
            };
        }
    },
    {
        id: 4,
        numberText: "Q51",
        topic: "Horizontal Retardation & Stopping Time",
        exam: "CBSE AIPMT 2007",
        difficulty: "Easy",
        text: "A block <span class='math-sym'>B</span> is pushed momentarily along a horizontal surface with an initial velocity <span class='math-sym'>v</span>. If <span class='math-sym'>&mu;</span> is the coefficient of sliding friction between <span class='math-sym'>B</span> and the surface, block <span class='math-sym'>B</span> will come to rest after a time:",
        options: [
            "v / (g &mu;)",
            "g &mu; / v",
            "g / v",
            "v / g"
        ],
        answerIndex: 0,
        sliders: [
            { id: "init-velocity", label: "Initial Speed (v)", min: 2.0, max: 15.0, val: 8.0, step: 0.5, units: "m/s", symbol: "v" },
            { id: "coeff-sliding", label: "Friction coeff (μ)", min: 0.1, max: 0.8, val: 0.4, step: 0.05, units: "", symbol: "μ" }
        ],
        explanationHtml: `
            <div class="exp-section-title">Concept & Mechanics Breakdown</div>
            <p class="math-concept">
                This problem explores uniform deceleration caused by a constant kinetic frictional force:
            </p>
            
            <div class="math-block-container">
                <div class="equation-row">f<sub>k</sub> = &mu; &middot; R = &mu; &middot; m &middot; g</div>
                <div class="equation-label">Kinetic Frictional Force</div>
            </div>
            
            <div class="derivation-grid">
                <div class="derivation-step">
                    <h5>Dynamic Retardation</h5>
                    <p>Applying Newton's Second law horizontally:</p>
                    <p class="math-sym-purple">F<sub>net</sub> = -f<sub>k</sub> = m &middot; a</p>
                    <p class="math-sym-purple">a = - &mu; &middot; g</p>
                </div>
                <div class="derivation-step">
                    <h5>First Equation of Motion</h5>
                    <p>Using the kinematic relation:</p>
                    <p class="math-sym-purple">v<sub>final</sub> = v<sub>initial</sub> + a &middot; t</p>
                    <p>Substituting final velocity <span class="math-sym">v<sub>final</sub> = 0</span>:</p>
                    <p class="math-sym-purple">0 = v - &mu; &middot; g &middot; t</p>
                </div>
            </div>
            
            <p style="margin-top: 1rem;">
                Isolating time (<span class="math-sym">t</span>) yields:
            </p>
            <div class="math-block-container">
                <div class="equation-row" style="color: var(--state-success);">
                    t = 
                    <span class="math-fraction">
                        <span class="fraction-num">v</span>
                        <span class="fraction-den">&mu; &middot; g</span>
                    </span>
                </div>
            </div>
        `,
        initSvg: function(container, fbdVisible) {
            container.innerHTML = `
                <svg width="100%" height="100%" viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" class="${fbdVisible ? '' : 'fbd-hidden'}">
                    <!-- Ground base -->
                    <line x1="20" y1="230" x2="380" y2="230" stroke="var(--text-secondary)" stroke-width="3"/>
                    <!-- Tick marks on ground to show movement -->
                    <path d="M 50 230 L 45 235 M 100 230 L 95 235 M 150 230 L 145 235 M 200 230 L 195 235 M 250 230 L 245 235 M 300 230 L 295 235 M 350 230 L 345 235" stroke="var(--text-muted)" stroke-width="1"/>

                    <!-- Sliding Block B -->
                    <g id="sliding-block-b" transform="translate(60, 185)">
                        <rect x="0" y="0" width="45" height="45" fill="rgba(139, 92, 246, 0.3)" stroke="var(--accent-purple)" stroke-width="2.5" rx="4"/>
                        <text x="22" y="27" fill="var(--text-primary)" font-weight="700" font-size="14" text-anchor="middle" font-family="var(--font-sans)">B</text>

                        <!-- FBD Vectors -->
                        <g class="vector-arrow-fbd">
                            <!-- Normal R -->
                            <line x1="22" y1="22" x2="22" y2="-28" stroke="var(--state-success)" stroke-width="2.5" marker-end="url(#arrow-success)"/>
                            <text x="32" y="-18" fill="var(--state-success)" font-weight="700" font-size="10" font-family="var(--font-mono)">R</text>

                            <!-- Gravity mg -->
                            <line x1="22" y1="22" x2="22" y2="72" stroke="var(--state-error)" stroke-width="2" marker-end="url(#arrow-error)"/>
                            <text x="32" y="65" fill="var(--state-error)" font-weight="700" font-size="10" font-family="var(--font-mono)">mg</text>

                            <!-- Velocity Arrow (Horizontal) -->
                            <line x1="22" y1="22" x2="72" y2="22" stroke="var(--accent-blue)" stroke-width="3" id="vec-vel" marker-end="url(#arrow-blue)"/>
                            <text x="50" y="14" fill="var(--accent-blue)" font-weight="700" font-size="10" font-family="var(--font-mono)" id="lbl-vel">v</text>

                            <!-- Retarding Friction Arrow (Opposite) -->
                            <line x1="22" y1="22" x2="-28" y2="22" stroke="var(--state-error)" stroke-width="2.5" id="vec-ret-fric" marker-end="url(#arrow-error)"/>
                            <text x="-25" y="14" fill="var(--state-error)" font-weight="700" font-size="10" font-family="var(--font-mono)">f_k</text>
                        </g>
                    </g>
                    
                    <!-- HUD readout -->
                    <rect x="250" y="20" width="130" height="75" fill="rgba(0,0,0,0.4)" rx="6" stroke="var(--border-glass)"/>
                    <text x="260" y="38" fill="var(--text-secondary)" font-size="10" font-family="var(--font-sans)">Deceleration (-a):</text>
                    <text x="260" y="56" fill="var(--state-error)" font-weight="700" font-size="14" font-family="var(--font-mono)" id="hud-decel">4.00 m/s²</text>
                    <text x="260" y="72" fill="var(--text-muted)" font-size="9" font-family="var(--font-sans)">Calculated Stop Time: <span id="hud-stoptime" style="font-weight:700; color:var(--accent-purple)">2.0s</span></text>

                    <!-- Markers Definitions -->
                    <defs>
                        <marker id="arrow-success" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-success)" />
                        </marker>
                        <marker id="arrow-error" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-error)" />
                        </marker>
                        <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-blue)" />
                        </marker>
                    </defs>
                </svg>
            `;
        },
        updatePhysics: function(values) {
            const v = parseFloat(values["init-velocity"]);
            const mu = parseFloat(values["coeff-sliding"]);
            
            const g = 9.81; // standard gravity
            const decel = mu * g;
            const stopTime = v / decel;
            
            document.getElementById("hud-decel").textContent = `${decel.toFixed(2)} m/s²`;
            document.getElementById("hud-stoptime").textContent = `${stopTime.toFixed(2)}s`;
            
            // Adjust current FBD speed arrow dynamically
            const vecVel = document.getElementById("vec-vel");
            const lblVel = document.getElementById("lbl-vel");
            if (vecVel && lblVel) {
                const arrowLen = Math.min(80, Math.max(20, v * 5));
                vecVel.setAttribute("x2", (22 + arrowLen).toString());
                lblVel.setAttribute("x", (22 + arrowLen - 10).toString());
                lblVel.textContent = `${v.toFixed(1)} m/s`;
            }
        },
        animate: function(values, isPlaying, tickCallback) {
            const v = parseFloat(values["init-velocity"]);
            const mu = parseFloat(values["coeff-sliding"]);
            
            const block = document.getElementById("sliding-block-b");
            const vecVel = document.getElementById("vec-vel");
            const lblVel = document.getElementById("lbl-vel");
            if (!block) return null;
            
            const g = 9.81 * 30; // scaled gravity for faster visual stops
            const decel = mu * g;
            const stopTime = v / decel;
            
            let frameId = null;
            let startTime = null;
            
            const run = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const elapsed = (timestamp - startTime) / 1000; // in seconds
                
                if (elapsed >= stopTime) {
                    // Stopped
                    const finalDist = v * stopTime - 0.5 * decel * stopTime * stopTime;
                    const finalX = 60 + Math.min(240, finalDist);
                    block.setAttribute("transform", `translate(${finalX}, 185)`);
                    
                    if (vecVel) vecVel.setAttribute("x2", "22");
                    if (lblVel) lblVel.textContent = "0.0 m/s";
                } else {
                    // Retarding movement
                    const currentDist = v * elapsed - 0.5 * decel * elapsed * elapsed;
                    const currentX = 60 + Math.min(240, currentDist);
                    
                    const curSpeed = v - decel * elapsed;
                    block.setAttribute("transform", `translate(${currentX}, 185)`);
                    
                    if (vecVel) {
                        const arrowLen = Math.max(0, curSpeed * 5);
                        vecVel.setAttribute("x2", (22 + arrowLen).toString());
                    }
                    if (lblVel) {
                        lblVel.textContent = `${curSpeed.toFixed(1)} m/s`;
                    }
                    
                    frameId = requestAnimationFrame(run);
                }
            };
            
            if (isPlaying) {
                run(performance.now());
            }
            return {
                stop: () => {
                    cancelAnimationFrame(frameId);
                    if (block) block.setAttribute("transform", "translate(60, 185)");
                    // Reset vectors
                    this.updatePhysics(values);
                }
            };
        }
    },
    {
        id: 5,
        numberText: "Q52",
        topic: "Pulley equilibrium & Friction limits",
        exam: "CBSE AIPMT 2004",
        difficulty: "Hard",
        text: "The coefficient of static friction, <span class='math-sym'>&mu;<sub>s</sub></span>, between block <span class='math-sym'>A</span> of mass <span class='math-sym'>2 kg</span> and the table is <span class='math-sym'>0.2</span>. What would be the maximum mass value of block <span class='math-sym'>B</span>, so that the two blocks do not move? The string and the pulley are assumed to be smooth and massless (<span class='math-sym'>g = 10 m/s²</span>).",
        options: [
            "2.0 kg",
            "4.0 kg",
            "0.2 kg",
            "0.4 kg"
        ],
        answerIndex: 3,
        sliders: [
            { id: "mass-a", label: "Mass of A (m_A)", min: 0.5, max: 4.5, val: 2.0, step: 0.1, units: "kg", symbol: "m_A" },
            { id: "mass-b", label: "Mass of B (m_B)", min: 0.1, max: 2.5, val: 0.8, step: 0.1, units: "kg", symbol: "m_B" },
            { id: "coeff-pulley", label: "Friction coeff (μ_s)", min: 0.05, max: 0.8, val: 0.2, step: 0.05, units: "", symbol: "μ_s" }
        ],
        explanationHtml: `
            <div class="exp-section-title">Concept & Mechanics Breakdown</div>
            <p class="math-concept">
                Analyze each block in equilibrium. For the system to remain static, the pulling force exerted by hanging block <span class="math-sym">B</span> must not exceed the maximum limiting static friction on table block <span class="math-sym">A</span>:
            </p>
            
            <div class="derivation-grid">
                <div class="derivation-step">
                    <h5>Suspended Block B equilibrium</h5>
                    <p>Gravity pulls Block B down with force:</p>
                    <p class="math-sym-purple">F<sub>pull</sub> = T = m<sub>B</sub> &middot; g</p>
                </div>
                <div class="derivation-step">
                    <h5>Table Block A Limiting Friction</h5>
                    <p>Normal force on A is <span class="math-sym">R = m<sub>A</sub> &middot; g</span>. The maximum static friction opposing slip is:</p>
                    <p class="math-sym-purple">f<sub>limit</sub> = &mu;<sub>s</sub> &middot; m<sub>A</sub> &middot; g</p>
                </div>
            </div>

            <p style="margin-top: 1rem;">
                For the blocks <strong>not to move</strong>, the tension (<span class="math-sym">T</span>) must be less than or equal to the limiting friction (<span class="math-sym">f<sub>limit</sub></span>):
            </p>
            
            <div class="math-block-container">
                <div class="equation-row">T &le; f<sub>limit</sub></div>
                <div class="equation-row" style="margin-top: 0.5rem;">
                    m<sub>B</sub> &middot; g &le; &mu;<sub>s</sub> &middot; m<sub>A</sub> &middot; g &rArr; m<sub>B</sub> &le; &mu;<sub>s</sub> &middot; m<sub>A</sub>
                </div>
                <div class="equation-row" style="margin-top: 0.5rem; color: var(--state-success);">
                    Max m<sub>B</sub> = 0.2 &middot; 2 kg = 0.4 kg
                </div>
            </div>
        `,
        initSvg: function(container, fbdVisible) {
            container.innerHTML = `
                <svg width="100%" height="100%" viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" class="${fbdVisible ? '' : 'fbd-hidden'}">
                    <!-- Table top and support -->
                    <line x1="20" y1="180" x2="280" y2="180" stroke="var(--text-secondary)" stroke-width="3"/>
                    <line x1="280" y1="180" x2="280" y2="280" stroke="var(--text-secondary)" stroke-width="2"/>
                    
                    <!-- Pulley -->
                    <circle cx="280" cy="180" r="10" fill="var(--bg-base)" stroke="var(--text-primary)" stroke-width="2"/>
                    <circle cx="280" cy="180" r="3" fill="var(--text-primary)"/>

                    <g id="pulley-system-group">
                        <!-- Table Block A -->
                        <g id="table-block-a" transform="translate(100, 140)">
                            <rect x="0" y="0" width="40" height="40" fill="rgba(139, 92, 246, 0.3)" stroke="var(--accent-purple)" stroke-width="2" rx="3" id="block-a-rect"/>
                            <text x="20" y="24" fill="var(--text-primary)" font-weight="700" font-size="12" text-anchor="middle" font-family="var(--font-sans)" id="txt-mass-a">A</text>

                            <!-- FBD Vectors Block A -->
                            <g class="vector-arrow-fbd">
                                <!-- Tension vector -->
                                <line x1="20" y1="20" x2="70" y2="20" stroke="var(--accent-blue)" stroke-width="2.5" marker-end="url(#arrow-blue)"/>
                                <text x="55" y="12" fill="var(--accent-blue)" font-weight="700" font-size="9" font-family="var(--font-mono)">T</text>

                                <!-- Normal force R -->
                                <line x1="20" y1="20" x2="20" y2="-30" stroke="var(--state-success)" stroke-width="2" marker-end="url(#arrow-success)"/>
                                <text x="28" y="-20" fill="var(--state-success)" font-weight="700" font-size="9" font-family="var(--font-mono)">R</text>

                                <!-- Gravity force mAg -->
                                <line x1="20" y1="20" x2="20" y2="70" stroke="var(--state-error)" stroke-width="2" marker-end="url(#arrow-error)"/>
                                <text x="28" y="65" fill="var(--state-error)" font-weight="700" font-size="9" font-family="var(--font-mono)">m_A g</text>

                                <!-- Friction force f_s -->
                                <line x1="20" y1="20" x2="-30" y2="20" stroke="var(--state-error)" stroke-width="2.5" id="vec-f-fs" marker-end="url(#arrow-error)"/>
                                <text x="-25" y="12" fill="var(--state-error)" font-weight="700" font-size="9" font-family="var(--font-mono)" id="lbl-f-fs">f_s</text>
                            </g>
                        </g>

                        <!-- String horizontal -->
                        <line x1="140" y1="160" x2="280" y2="160" stroke="var(--text-primary)" stroke-width="2" id="str-hor"/>

                        <!-- String vertical -->
                        <line x1="290" y1="180" x2="290" y2="230" stroke="var(--text-primary)" stroke-width="2" id="str-vert"/>

                        <!-- Hanging Block B -->
                        <g id="hanging-block-b" transform="translate(270, 230)">
                            <rect x="0" y="0" width="40" height="40" fill="rgba(59, 130, 246, 0.2)" stroke="var(--accent-blue)" stroke-width="2" rx="3" id="block-b-rect"/>
                            <text x="20" y="24" fill="var(--text-primary)" font-weight="700" font-size="12" text-anchor="middle" font-family="var(--font-sans)" id="txt-mass-b">B</text>

                            <!-- FBD Vectors Block B -->
                            <g class="vector-arrow-fbd">
                                <!-- Tension vector -->
                                <line x1="20" y1="20" x2="20" y2="-30" stroke="var(--accent-blue)" stroke-width="2.5" marker-end="url(#arrow-blue)"/>
                                <text x="28" y="-18" fill="var(--accent-blue)" font-weight="700" font-size="9" font-family="var(--font-mono)">T</text>

                                <!-- Gravity force mBg -->
                                <line x1="20" y1="20" x2="20" y2="70" stroke="var(--state-error)" stroke-width="2" marker-end="url(#arrow-error)"/>
                                <text x="28" y="65" fill="var(--state-error)" font-weight="700" font-size="9" font-family="var(--font-mono)">m_B g</text>
                            </g>
                        </g>
                    </g>

                    <!-- Real-Time HUD readout -->
                    <rect x="15" y="20" width="130" height="75" fill="rgba(0,0,0,0.4)" rx="6" stroke="var(--border-glass)"/>
                    <text x="25" y="38" fill="var(--text-secondary)" font-size="10" font-family="var(--font-sans)">Max Allowed B:</text>
                    <text x="25" y="56" fill="var(--state-success)" font-weight="700" font-size="14" font-family="var(--font-mono)" id="hud-mass-b-limit">0.40 kg</text>
                    <text x="25" y="72" fill="var(--text-muted)" font-size="9" font-family="var(--font-sans)">State: <span id="hud-pulley-status" style="font-weight:700;">Static</span></text>

                    <!-- Markers Definitions -->
                    <defs>
                        <marker id="arrow-success" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-success)" />
                        </marker>
                        <marker id="arrow-error" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-error)" />
                        </marker>
                        <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-blue)" />
                        </marker>
                    </defs>
                </svg>
            `;
        },
        updatePhysics: function(values) {
            const mA = parseFloat(values["mass-a"]);
            const mB = parseFloat(values["mass-b"]);
            const mu = parseFloat(values["coeff-pulley"]);
            
            const g = 10;
            const limitMB = mu * mA;
            
            document.getElementById("txt-mass-a").textContent = `${mA.toFixed(1)} kg`;
            document.getElementById("txt-mass-b").textContent = `${mB.toFixed(1)} kg`;
            document.getElementById("hud-mass-b-limit").textContent = `${limitMB.toFixed(2)} kg`;
            
            // Adjust box dimensions based on relative masses
            const rectA = document.getElementById("block-a-rect");
            const rectB = document.getElementById("block-b-rect");
            
            if (rectA) {
                const dimA = 30 + mA * 5;
                rectA.setAttribute("width", dimA.toString());
                rectA.setAttribute("height", dimA.toString());
                rectA.setAttribute("y", (40 - dimA).toString()); // Keep bottom aligned with floor
            }
            if (rectB) {
                const dimB = 30 + mB * 5;
                rectB.setAttribute("width", dimB.toString());
                rectB.setAttribute("height", dimB.toString());
            }
            
            const isMoving = mB > limitMB;
            const statusLabel = document.getElementById("hud-pulley-status");
            const vecFs = document.getElementById("vec-f-fs");
            const lblFs = document.getElementById("lbl-f-fs");
            
            if (isMoving) {
                statusLabel.textContent = "Accelerating!";
                statusLabel.style.color = "var(--state-error)";
                
                // Friction is saturated at limiting friction
                if (vecFs) {
                    const arrowLen = Math.min(65, Math.max(15, mu * mA * 25));
                    vecFs.setAttribute("x2", (20 - arrowLen).toString());
                    vecFs.setAttribute("stroke", "var(--state-error)");
                }
                if (lblFs) {
                    lblFs.textContent = `f_k`;
                    lblFs.setAttribute("fill", "var(--state-error)");
                }
            } else {
                statusLabel.textContent = "Static Equilibrium";
                statusLabel.style.color = "var(--state-success)";
                
                // Friction balances tension (mB * g)
                if (vecFs) {
                    const arrowLen = Math.min(65, Math.max(15, mB * 25));
                    vecFs.setAttribute("x2", (20 - arrowLen).toString());
                    vecFs.setAttribute("stroke", "var(--state-success)");
                }
                if (lblFs) {
                    lblFs.textContent = `f_s = T`;
                    lblFs.setAttribute("fill", "var(--state-success)");
                }
            }
        },
        animate: function(values, isPlaying, tickCallback) {
            const mA = parseFloat(values["mass-a"]);
            const mB = parseFloat(values["mass-b"]);
            const mu = parseFloat(values["coeff-pulley"]);
            
            const g = 9.81 * 15; // Scaled gravity for visualizer speed
            const limitMB = mu * mA;
            const isMoving = mB > limitMB;
            
            const blockA = document.getElementById("table-block-a");
            const blockB = document.getElementById("hanging-block-b");
            const strHor = document.getElementById("str-hor");
            const strVert = document.getElementById("str-vert");
            
            if (!blockA || !blockB) return null;
            
            let frameId = null;
            let offset = 0;
            let speed = 0;
            
            // Calc dynamic system acceleration
            // a = (mB * g - mu * mA * g) / (mA + mB)
            const acc = isMoving ? ((mB - mu * mA) * g) / (mA + mB) : 0;
            
            const run = () => {
                if (isMoving) {
                    speed += acc * 0.05;
                    offset += speed;
                    
                    if (offset > 120) {
                        // Reset wrap
                        offset = 0;
                        speed = 0;
                    }
                    
                    blockA.setAttribute("transform", `translate(${100 + offset}, 140)`);
                    blockB.setAttribute("transform", `translate(270, ${230 + offset})`);
                    
                    // Modify strings
                    if (strHor) strHor.setAttribute("x1", (140 + offset).toString());
                    if (strVert) strVert.setAttribute("y2", (230 + offset).toString());
                } else {
                    // Small visual wobble to indicate it is locked
                    offset = Math.sin(Date.now() * 0.08) * 0.75;
                    blockA.setAttribute("transform", `translate(${100 + offset}, 140)`);
                    blockB.setAttribute("transform", `translate(${270 + offset * 0.2}, 230)`);
                }
                
                frameId = requestAnimationFrame(run);
            };
            
            if (isPlaying) {
                run();
            }
            return {
                stop: () => {
                    cancelAnimationFrame(frameId);
                    if (blockA) blockA.setAttribute("transform", "translate(100, 140)");
                    if (blockB) blockB.setAttribute("transform", "translate(270, 230)");
                    if (strHor) strHor.setAttribute("x1", "140");
                    if (strVert) strVert.setAttribute("y2", "230");
                }
            };
        }
    },
    {
        id: 6,
        numberText: "Q53",
        topic: "Limiting Friction & Slip Dynamics",
        exam: "CBSE AIPMT 2002",
        difficulty: "Medium",
        text: "A block of mass <span class='math-sym'>10 kg</span> is placed on a rough horizontal surface having coefficient of friction <span class='math-sym'>&mu; = 0.5</span>. If a horizontal force of <span class='math-sym'>100 N</span> is applied on it, then the acceleration of the block will be: (Take <span class='math-sym'>g = 10 m/s²</span>).",
        options: [
            "15 m/s²",
            "10 m/s²",
            "5 m/s²",
            "0.5 m/s²"
        ],
        answerIndex: 2,
        sliders: [
            { id: "applied-force", label: "Applied Force (F)", min: 0, max: 200, val: 100, step: 5, units: "N", symbol: "F" },
            { id: "block-mass", label: "Block mass (M)", min: 5, max: 25, val: 10, step: 1, units: "kg", symbol: "M" },
            { id: "surface-friction", label: "Friction coeff (μ)", min: 0.1, max: 0.9, val: 0.5, step: 0.05, units: "", symbol: "μ" }
        ],
        explanationHtml: `
            <div class="exp-section-title">Concept & Mechanics Breakdown</div>
            <p class="math-concept">
                This problem tests your ability to determine if a block slips by calculating its <strong>limiting friction</strong>:
            </p>
            
            <div class="math-block-container">
                <div class="equation-row">f<sub>L</sub> = &mu; &middot; R = &mu; &middot; m &middot; g</div>
                <div class="equation-label">Limiting (Maximum) Friction Force</div>
            </div>
            
            <div class="derivation-grid">
                <div class="derivation-step">
                    <h5>Calculation of Limiting Friction</h5>
                    <p>Substituting the values from the problem:</p>
                    <p class="math-sym-purple">f<sub>L</sub> = 0.5 &middot; (10 kg) &middot; (10 m/s²) = 50 N</p>
                </div>
                <div class="derivation-step">
                    <h5>Frictional Slip Check</h5>
                    <p>Compare the applied force (<span class="math-sym">F = 100 N</span>) with the limit:</p>
                    <p class="math-sym-purple">F<sub>applied</sub> (100 N) &gt; f<sub>L</sub> (50 N)</p>
                    <p>Since the applied force exceeds the limit, the block <strong>slips</strong>.</p>
                </div>
            </div>

            <p style="margin-top: 1rem;">
                With the block in motion, kinetic friction acts opposes the force. Under Newton's Second Law:
            </p>
            
            <div class="math-block-container">
                <div class="equation-row">F<sub>net</sub> = F<sub>applied</sub> - f<sub>L</sub> = m &middot; a</div>
                <div class="equation-row" style="margin-top: 0.5rem; color: var(--state-success);">
                    a = 
                    <span class="math-fraction">
                        <span class="fraction-num">F<sub>applied</sub> - f<sub>L</sub></span>
                        <span class="fraction-den">m</span>
                    </span>
                    = 
                    <span class="math-fraction">
                        <span class="fraction-num">100 - 50</span>
                        <span class="fraction-den">10</span>
                    </span>
                    = 5 m/s²
                </div>
            </div>
        `,
        initSvg: function(container, fbdVisible) {
            container.innerHTML = `
                <svg width="100%" height="100%" viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg" class="${fbdVisible ? '' : 'fbd-hidden'}">
                    <!-- Ground base -->
                    <line x1="20" y1="220" x2="380" y2="220" stroke="var(--text-secondary)" stroke-width="3"/>
                    <!-- Hatched floor -->
                    <path d="M 30 220 L 25 225 M 70 220 L 65 225 M 110 220 L 105 225 M 150 220 L 145 225 M 190 220 L 185 225 M 230 220 L 225 225 M 270 220 L 265 225 M 310 220 L 305 225 M 350 220 L 345 225" stroke="var(--text-muted)" stroke-width="1.5"/>

                    <!-- Mass Block A -->
                    <g id="push-block-a" transform="translate(100, 160)">
                        <rect x="0" y="0" width="60" height="60" fill="rgba(139, 92, 246, 0.3)" stroke="var(--accent-purple)" stroke-width="2.5" rx="4" id="p-block-rect"/>
                        <text x="30" y="35" fill="var(--text-primary)" font-weight="700" font-size="14" text-anchor="middle" font-family="var(--font-sans)" id="p-block-mass">10 kg</text>

                        <!-- FBD Vectors Block A -->
                        <g class="vector-arrow-fbd">
                            <!-- Pushing Force (from left boundary) -->
                            <line x1="-40" y1="30" x2="-2" y2="30" stroke="var(--accent-blue)" stroke-width="3" id="vec-push-f" marker-end="url(#arrow-blue)"/>
                            
                            <!-- Friction vector -->
                            <line x1="0" y1="30" x2="-50" y2="30" stroke="var(--state-error)" stroke-width="2.5" id="vec-push-fric" marker-end="url(#arrow-error)"/>
                            <text x="-40" y="20" fill="var(--state-error)" font-weight="700" font-size="9" font-family="var(--font-mono)" id="lbl-push-fric">f</text>

                            <!-- Normal force R -->
                            <line x1="30" y1="30" x2="30" y2="-25" stroke="var(--state-success)" stroke-width="2" marker-end="url(#arrow-success)"/>
                            <text x="38" y="-15" fill="var(--state-success)" font-weight="700" font-size="9" font-family="var(--font-mono)">R</text>

                            <!-- Gravity force mg -->
                            <line x1="30" y1="30" x2="30" y2="85" stroke="var(--state-error)" stroke-width="2" marker-end="url(#arrow-error)"/>
                            <text x="38" y="78" fill="var(--state-error)" font-weight="700" font-size="9" font-family="var(--font-mono)" id="lbl-push-g">mg</text>
                        </g>
                    </g>
                    
                    <!-- HUD readout -->
                    <rect x="250" y="20" width="130" height="75" fill="rgba(0,0,0,0.4)" rx="6" stroke="var(--border-glass)"/>
                    <text x="260" y="38" fill="var(--text-secondary)" font-size="10" font-family="var(--font-sans)">Limiting Friction f_L:</text>
                    <text x="260" y="56" fill="var(--state-warning)" font-weight="700" font-size="14" font-family="var(--font-mono)" id="hud-push-flimit">50.0 N</text>
                    <text x="260" y="72" fill="var(--text-muted)" font-size="9" font-family="var(--font-sans)">Acceleration: <span id="hud-push-acc" style="font-weight:700; color:var(--state-success)">5.0 m/s²</span></text>

                    <!-- Markers Definitions -->
                    <defs>
                        <marker id="arrow-success" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-success)" />
                        </marker>
                        <marker id="arrow-error" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--state-error)" />
                        </marker>
                        <marker id="arrow-blue" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-blue)" />
                        </marker>
                    </defs>
                </svg>
            `;
        },
        updatePhysics: function(values) {
            const force = parseFloat(values["applied-force"]);
            const mass = parseFloat(values["block-mass"]);
            const mu = parseFloat(values["surface-friction"]);
            
            const g = 10;
            const limitingFriction = mu * mass * g;
            
            let accel = 0;
            const hasSlipped = force > limitingFriction;
            
            if (hasSlipped) {
                accel = (force - limitingFriction) / mass;
            }
            
            document.getElementById("p-block-mass").textContent = `${mass.toFixed(0)} kg`;
            document.getElementById("hud-push-flimit").textContent = `${limitingFriction.toFixed(1)} N`;
            document.getElementById("hud-push-acc").textContent = `${accel.toFixed(2)} m/s²`;
            
            // Adjust box size on mass
            const rect = document.getElementById("p-block-rect");
            const massTxt = document.getElementById("p-block-mass");
            if (rect) {
                const dim = 40 + mass * 2;
                rect.setAttribute("width", dim.toString());
                rect.setAttribute("height", dim.toString());
                rect.setAttribute("y", (60 - dim).toString());
                if (massTxt) {
                    massTxt.setAttribute("y", (60 - dim / 2 + 5).toString());
                    massTxt.setAttribute("x", (dim / 2).toString());
                }
            }
            
            // Scale vectors
            const vecPush = document.getElementById("vec-push-f");
            const vecFric = document.getElementById("vec-push-fric");
            const lblFric = document.getElementById("lbl-push-fric");
            const lblG = document.getElementById("lbl-push-g");
            
            if (vecPush) {
                const arrowLen = Math.min(80, Math.max(10, force * 0.4));
                vecPush.setAttribute("x1", (-arrowLen - 2).toString());
            }
            
            if (vecFric && lblFric) {
                const currentFrictionForce = hasSlipped ? limitingFriction : force;
                const arrowLen = Math.min(75, Math.max(10, currentFrictionForce * 0.4));
                vecFric.setAttribute("x2", (-arrowLen).toString());
                lblFric.textContent = `f = ${currentFrictionForce.toFixed(0)} N`;
                lblFric.setAttribute("x", (-arrowLen / 2 - 15).toString());
            }
            
            if (lblG) {
                lblG.textContent = `W = ${(mass * g).toFixed(0)} N`;
            }
        },
        animate: function(values, isPlaying, tickCallback) {
            const force = parseFloat(values["applied-force"]);
            const mass = parseFloat(values["block-mass"]);
            const mu = parseFloat(values["surface-friction"]);
            
            const g = 10;
            const limitingFriction = mu * mass * g;
            const hasSlipped = force > limitingFriction;
            const acc = hasSlipped ? ((force - limitingFriction) / mass) * 20 : 0; // Scale accel
            
            const block = document.getElementById("push-block-a");
            if (!block) return null;
            
            let frameId = null;
            let posX = 100;
            let speed = 0;
            
            const run = () => {
                if (hasSlipped) {
                    speed += acc * 0.05;
                    posX += speed;
                    
                    if (posX > 300) {
                        posX = 40;
                        speed = 0;
                    }
                    block.setAttribute("transform", `translate(${posX}, 160)`);
                } else {
                    // Locked wobble
                    const shake = Math.sin(Date.now() * 0.1) * 0.5;
                    block.setAttribute("transform", `translate(${100 + shake}, 160)`);
                }
                
                frameId = requestAnimationFrame(run);
            };
            
            if (isPlaying) {
                run();
            }
            return {
                stop: () => {
                    cancelAnimationFrame(frameId);
                    if (block) block.setAttribute("transform", "translate(100, 160)");
                }
            };
        }
    }
];

// App State Global Manager
const state = {
    currentQuestionIndex: 0,
    answers: Array(questions.length).fill(null), // null: unattempted, true: correct, false: incorrect
    isSimPlaying: false,
    activeAnimation: null
};

// Custom Light Confetti Canvas Particle Engine
const confetti = {
    canvas: null,
    ctx: null,
    particles: [],
    animationId: null,
    colors: ["#8b5cf6", "#3b82f6", "#10b981", "#f59e0b", "#f43f5e", "#ec4899"],
    
    init: function() {
        this.canvas = document.getElementById("confetti-canvas");
        if (this.canvas) {
            this.ctx = this.canvas.getContext("2d");
            this.resize();
            window.addEventListener("resize", () => this.resize());
        }
    },
    
    resize: function() {
        if (this.canvas) {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }
    },
    
    launch: function() {
        this.particles = [];
        const count = 120;
        
        // Spawn from left and right corners
        for (let i = 0; i < count; i++) {
            // Left
            this.particles.push({
                x: 0,
                y: window.innerHeight,
                angle: -Math.PI / 4 + (Math.random() - 0.5) * 0.4,
                speed: 15 + Math.random() * 20,
                radius: 4 + Math.random() * 5,
                color: this.colors[Math.floor(Math.random() * this.colors.length)],
                decay: 0.95 + Math.random() * 0.03,
                gravity: 0.6,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.2
            });
            // Right
            this.particles.push({
                x: window.innerWidth,
                y: window.innerHeight,
                angle: -Math.PI * 3 / 4 + (Math.random() - 0.5) * 0.4,
                speed: 15 + Math.random() * 20,
                radius: 4 + Math.random() * 5,
                color: this.colors[Math.floor(Math.random() * this.colors.length)],
                decay: 0.95 + Math.random() * 0.03,
                gravity: 0.6,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.2
            });
        }
        
        if (this.animationId) cancelAnimationFrame(this.animationId);
        this.animate();
    },
    
    animate: function() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        let active = false;
        
        this.particles.forEach((p) => {
            p.x += Math.cos(p.angle) * p.speed;
            p.y += Math.sin(p.angle) * p.speed + p.gravity;
            p.speed *= p.decay;
            p.rotation += p.rotationSpeed;
            
            if (p.speed > 0.2 && p.y < window.innerHeight && p.x > 0 && p.x < window.innerWidth) {
                active = true;
                
                this.ctx.save();
                this.ctx.translate(p.x, p.y);
                this.ctx.rotate(p.rotation);
                this.ctx.fillStyle = p.color;
                this.ctx.fillRect(-p.radius, -p.radius, p.radius * 2, p.radius * 2);
                this.ctx.restore();
            }
        });
        
        if (active) {
            this.animationId = requestAnimationFrame(() => this.animate());
        } else {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
};

// UI Controller functions
const UI = {
    init: function() {
        this.renderSidebarQuestions();
        this.loadActiveQuestion();
        this.setupEventListeners();
        this.updateOverallProgress();
        confetti.init();
    },
    
    renderSidebarQuestions: function() {
        const list = document.getElementById("question-list");
        list.innerHTML = "";
        
        questions.forEach((q, idx) => {
            const li = document.createElement("li");
            li.className = `question-item ${idx === state.currentQuestionIndex ? 'active' : ''}`;
            
            // Calculate state dot class
            let dotClass = "";
            if (state.answers[idx] === true) dotClass = "solved";
            else if (state.answers[idx] === false) dotClass = "incorrect";
            
            li.innerHTML = `
                <div class="q-info-meta">
                    <span class="q-label">Question ${idx + 1} (${q.numberText})</span>
                    <span class="q-topic">${q.topic}</span>
                </div>
                <div class="status-dot ${dotClass}" id="sidebar-dot-${idx}"></div>
            `;
            
            li.addEventListener("click", () => this.switchQuestion(idx));
            list.appendChild(li);
        });
    },
    
    switchQuestion: function(index) {
        if (index === state.currentQuestionIndex) return;
        
        // Stop current animation if running
        this.stopSimulation();
        
        state.currentQuestionIndex = index;
        
        // Update active sidebar styles
        const items = document.querySelectorAll(".question-item");
        items.forEach((item, idx) => {
            if (idx === index) item.classList.add("active");
            else item.classList.remove("active");
        });
        
        this.loadActiveQuestion();
    },
    
    loadActiveQuestion: function() {
        const q = questions[state.currentQuestionIndex];
        
        // Tags
        document.getElementById("header-q-title").textContent = `Question ${state.currentQuestionIndex + 1} (${q.numberText})`;
        document.getElementById("exam-tag").textContent = q.exam;
        document.getElementById("difficulty-tag").textContent = q.difficulty;
        
        // Adjust badge styles depending on difficulty
        const diffBadge = document.getElementById("difficulty-tag");
        diffBadge.className = "badge difficulty-badge";
        if (q.difficulty === "Easy") {
            diffBadge.style.color = "var(--state-success)";
            diffBadge.style.borderColor = "rgba(16, 185, 129, 0.25)";
            diffBadge.style.backgroundColor = "rgba(16, 185, 129, 0.12)";
        } else if (q.difficulty === "Hard") {
            diffBadge.style.color = "var(--state-error)";
            diffBadge.style.borderColor = "rgba(244, 63, 94, 0.25)";
            diffBadge.style.backgroundColor = "rgba(244, 63, 94, 0.12)";
        } else {
            diffBadge.removeAttribute("style");
        }
        
        // Question Box
        document.getElementById("q-number-badge").textContent = q.numberText;
        document.getElementById("question-body").innerHTML = q.text;
        
        // Setup SVGs
        const canvas = document.getElementById("canvas-container");
        const fbdToggle = document.getElementById("fbd-toggle").checked;
        q.initSvg(canvas, fbdToggle);
        
        // Render dynamic sliders
        this.renderSliders(q.sliders);
        
        // Render dynamic option cards
        this.renderOptions(q.options);
        
        // Calculate physics immediately based on defaults
        this.triggerPhysicsUpdate();
        
        // Evaluate drawer layouts on active answers
        const expDrawer = document.getElementById("explanation-drawer");
        const feedbackBanner = document.getElementById("feedback-banner");
        
        if (state.answers[state.currentQuestionIndex] !== null) {
            // Already solved or answered
            expDrawer.classList.remove("hidden");
            document.getElementById("explanation-content-area").innerHTML = q.explanationHtml;
            this.revealAttemptFeedback(state.answers[state.currentQuestionIndex]);
        } else {
            expDrawer.classList.add("hidden");
            feedbackBanner.classList.add("hidden");
        }
    },
    
    renderSliders: function(slidersConfig) {
        const container = document.getElementById("sliders-container");
        container.innerHTML = "";
        
        slidersConfig.forEach((s) => {
            const group = document.createElement("div");
            group.className = "slider-group";
            
            group.innerHTML = `
                <div class="slider-info">
                    <span>${s.label}</span>
                    <span class="value" id="val-${s.id}">${s.val}${s.units}</span>
                </div>
                <input type="range" class="slider-control" id="${s.id}" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.val}">
            `;
            
            container.appendChild(group);
            
            // Add real-time event listener to update numerical readouts and SVG graphics
            const slider = group.querySelector("input");
            slider.addEventListener("input", (e) => {
                const valSpan = document.getElementById(`val-${s.id}`);
                if (valSpan) valSpan.textContent = `${e.target.value}${s.units}`;
                this.triggerPhysicsUpdate();
            });
        });
    },
    
    renderOptions: function(optionsText) {
        const container = document.getElementById("options-container");
        container.innerHTML = "";
        
        const q = questions[state.currentQuestionIndex];
        const prevAnswer = state.answers[state.currentQuestionIndex];
        
        const markers = ["a", "b", "c", "d"];
        optionsText.forEach((opt, idx) => {
            const card = document.createElement("div");
            card.className = "option-card";
            card.setAttribute("role", "radio");
            card.setAttribute("aria-checked", "false");
            
            card.innerHTML = `
                <div class="option-marker">${markers[idx].toUpperCase()}</div>
                <div class="option-content">${opt}</div>
            `;
            
            // If already answered, apply styling immediately
            if (prevAnswer !== null) {
                if (idx === q.answerIndex) {
                    card.classList.add("correct");
                } else if (prevAnswer === false && idx === this.getUserSelectedIncorrectIndex()) {
                    card.classList.add("incorrect");
                }
                card.style.pointerEvents = "none"; // lock clicking
            } else {
                card.addEventListener("click", () => this.handleOptionClick(idx, card));
            }
            
            container.appendChild(card);
        });
    },
    
    getUserSelectedIncorrectIndex: function() {
        // Simple mock helper, we can record indices in state later, but for now we just show red on incorrect clicks
        return this.lastClickedIndex;
    },
    lastClickedIndex: null,
    
    handleOptionClick: function(selectedIndex, cardElement) {
        const q = questions[state.currentQuestionIndex];
        const isCorrect = selectedIndex === q.answerIndex;
        
        this.lastClickedIndex = selectedIndex;
        state.answers[state.currentQuestionIndex] = isCorrect;
        
        // Disable further clicking
        const cards = document.querySelectorAll(".option-card");
        cards.forEach((c) => c.style.pointerEvents = "none");
        
        // Visual effects on click
        if (isCorrect) {
            cardElement.classList.add("correct");
            confetti.launch();
        } else {
            cardElement.classList.add("incorrect");
            // Highlight correct one as well
            cards[q.answerIndex].classList.add("correct");
        }
        
        // Update Sidebar Dot
        const dot = document.getElementById(`sidebar-dot-${state.currentQuestionIndex}`);
        if (dot) {
            dot.className = `status-dot ${isCorrect ? 'solved' : 'incorrect'}`;
        }
        
        // Update circular score progress
        this.updateOverallProgress();
        
        // Show Feedback banner
        this.revealAttemptFeedback(isCorrect);
        
        // Reveal solution breakdown dynamically
        const expDrawer = document.getElementById("explanation-drawer");
        expDrawer.classList.remove("hidden");
        document.getElementById("explanation-content-area").innerHTML = q.explanationHtml;
        
        // Scroll slightly to view solution
        setTimeout(() => {
            expDrawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 300);
    },
    
    revealAttemptFeedback: function(isCorrect) {
        const banner = document.getElementById("feedback-banner");
        const icon = document.getElementById("feedback-icon-placeholder");
        const title = document.getElementById("feedback-title");
        const desc = document.getElementById("feedback-desc");
        
        banner.className = `feedback-banner ${isCorrect ? '' : 'incorrect'}`;
        
        if (isCorrect) {
            icon.innerHTML = `
                <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="3" fill="none">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            `;
            title.textContent = "Perfectly Solved!";
            desc.textContent = "Your mathematical deduction aligns exactly with Newton's laws. Derivation unlocked below.";
        } else {
            icon.innerHTML = `
                <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="3" fill="none">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            `;
            title.textContent = "Incorrect Mechanics!";
            desc.textContent = "Classical mechanics dictates a different state. Review the step-by-step solver below to master the topic.";
        }
        
        banner.classList.remove("hidden");
    },
    
    triggerPhysicsUpdate: function() {
        const q = questions[state.currentQuestionIndex];
        const values = {};
        
        q.sliders.forEach((s) => {
            const input = document.getElementById(s.id);
            if (input) {
                values[s.id] = input.value;
            } else {
                values[s.id] = s.val;
            }
        });
        
        q.updatePhysics(values);
        
        // If simulation is running, we restart it to adapt to new sliders mid-simulation!
        if (state.isSimPlaying) {
            this.restartSimulationWithNewParams(values);
        }
    },
    
    updateOverallProgress: function() {
        const solved = state.answers.filter(a => a === true).length;
        const total = questions.length;
        const percent = Math.round((solved / total) * 100);
        
        // Update progress readout text
        document.getElementById("progress-percent").textContent = `${percent}%`;
        document.getElementById("score-text").textContent = `${solved} / ${total} Mastered`;
        
        // Animate SVG Ring Bar
        const bar = document.getElementById("progress-bar");
        if (bar) {
            // Circumference of radius 32 = 2 * PI * 32 = ~201
            const circumference = 201;
            const offset = circumference - (percent / 100) * circumference;
            bar.style.strokeDashoffset = offset;
        }
    },
    
    setupEventListeners: function() {
        // Theme Toggle Button click
        const themeBtn = document.getElementById("theme-toggle");
        themeBtn.addEventListener("click", () => {
            const body = document.body;
            body.classList.toggle("dark-theme");
            body.classList.toggle("light-theme");
            
            const isDark = body.classList.contains("dark-theme");
            document.getElementById("theme-label").textContent = isDark ? "Light Theme" : "Dark Theme";
            
            // Adjust glowing spheric positions
            const sunIcon = themeBtn.querySelector(".sun-icon");
            if (isDark) {
                sunIcon.style.transform = "rotate(0deg)";
            } else {
                sunIcon.style.transform = "rotate(180deg)";
            }
        });
        
        // FBD toggling checkbox changes
        const fbdToggle = document.getElementById("fbd-toggle");
        fbdToggle.addEventListener("change", (e) => {
            const container = document.getElementById("canvas-container").firstElementChild;
            if (container) {
                if (e.target.checked) {
                    container.classList.remove("fbd-hidden");
                } else {
                    container.classList.add("fbd-hidden");
                }
            }
        });
        
        // Play and Reset Buttons
        document.getElementById("btn-play-pause").addEventListener("click", () => this.toggleSimulation());
        document.getElementById("btn-reset").addEventListener("click", () => this.stopSimulation());
    },
    
    toggleSimulation: function() {
        if (state.isSimPlaying) {
            this.pauseSimulation();
        } else {
            this.startSimulation();
        }
    },
    
    startSimulation: function() {
        const q = questions[state.currentQuestionIndex];
        const playBtn = document.getElementById("btn-play-pause");
        
        state.isSimPlaying = true;
        
        // Toggle play icon
        playBtn.querySelector(".play-icon").classList.add("hidden");
        playBtn.querySelector(".pause-icon").classList.remove("hidden");
        playBtn.querySelector("span").textContent = "Pause";
        
        // Fetch values
        const values = {};
        q.sliders.forEach(s => {
            values[s.id] = parseFloat(document.getElementById(s.id).value);
        });
        
        // Launch custom physics engine timeline loop
        state.activeAnimation = q.animate(values, true);
    },
    
    pauseSimulation: function() {
        const playBtn = document.getElementById("btn-play-pause");
        
        state.isSimPlaying = false;
        
        playBtn.querySelector(".play-icon").classList.remove("hidden");
        playBtn.querySelector(".pause-icon").classList.add("hidden");
        playBtn.querySelector("span").textContent = "Resume";
        
        if (state.activeAnimation) {
            state.activeAnimation.stop();
        }
    },
    
    stopSimulation: function() {
        const playBtn = document.getElementById("btn-play-pause");
        
        state.isSimPlaying = false;
        
        playBtn.querySelector(".play-icon").classList.remove("hidden");
        playBtn.querySelector(".pause-icon").classList.add("hidden");
        playBtn.querySelector("span").textContent = "Animate";
        
        if (state.activeAnimation) {
            state.activeAnimation.stop();
            state.activeAnimation = null;
        }
        
        // Recalculate original vector layouts
        this.triggerPhysicsUpdate();
    },
    
    restartSimulationWithNewParams: function(values) {
        if (state.activeAnimation) {
            state.activeAnimation.stop();
        }
        const q = questions[state.currentQuestionIndex];
        state.activeAnimation = q.animate(values, true);
    }
};

// Initialize application on DOM load
window.addEventListener("DOMContentLoaded", () => UI.init());
