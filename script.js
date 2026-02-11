const scrollContainer = document.getElementById('adventureScroll');

scrollContainer.addEventListener('click', function () {
    if (!this.classList.contains('open')) {
        this.classList.add('open');

        new Audio('paper-scroll.mp3').play();
    }
});

function enterWorld() {
    const intro = document.getElementById('intro-section');
    const mainInterface = document.getElementById('main-interface');
    const logo = document.getElementById('mainLogo');

    intro.classList.add('fade-out');

    logo.classList.add('shrink');

    setTimeout(() => {
        intro.style.display = 'none';
        mainInterface.style.display = 'flex';

        setTimeout(() => {
            mainInterface.style.opacity = '1';
        }, 50);

    }, 1000);
}

function showContent(section) {
    const contentArea = document.getElementById('contentArea');

    let htmlContent = "";
    switch (section) {
        case 'History':
            htmlContent = `
            <h2> The Genesis of Modern RPGs</h2>
            <p class="intro">Before 1974, "gaming" usually meant board games like Monopoly or complex historical miniature wargaming. The idea of playing a single character, growing in power, and exploring a persistent fantasy world did not exist until Dungeons & Dragons forged the path.</p>

                        <div class="history-block">
                            <div class="history-img-container">
                                <img src="GG & DA.jpg" alt="Gary Gygax and Dave Arneson">
                                <p style="font-size: 0.8rem; text-align: center; color: #888; margin-top: 5px;">The Masters</p>
                            </div>
                            <div class="history-text-container">
                                <h3>The Lake Geneva Meeting</h3>
                                <p>D&D was born from the meeting of two minds in Lake Geneva, Wisconsin. <strong>Gary Gygax</strong> was a wargamer deeply involved in historical miniature combat. He had developed <em>Chainmail</em>, a set of rules for medieval battles.</p>
                                <p><strong>Dave Arneson</strong>, from Minnesota, had taken those rules and adapted them for a "fantasy campaign" called Blackmoor, where players controlled individual heroes exploring a dungeon rather than whole armies. When Arneson showed Gygax his innovations in 1972, Gygax realized the potential immediately. They collaborated to formalize these rules, publishing the first "white box" set of Dungeons & Dragons in 1974.</p>
                            </div>
                        </div>

                        <div class="history-block reverse">
                             <div class="history-img-container">
                                <img src="LOTR.jpg" alt="Fantasy Book Covers">
                                <p style="font-size: 0.8rem; text-align: center; color: #888; margin-top: 5px;">Not only Tolkien, but many more as well</p>
                            </div>
                            <div class="history-text-container">
                                <h3>Literary Foundations</h3>
                                <p>While the mechanics came from wargaming, the soul of the game came from "Appendix N"—the list of inspirational reading Gygax included in the Dungeon Masters Guide. The game was heavily influenced by the "swords and sorcery" genre.</p>
                                <p>Key inspirations included <strong>J.R.R. Tolkien's</strong> <em>Lord of the Rings</em> (giving us elves, dwarves, and halflings), <strong>Robert E. Howard's</strong> <em>Conan the Barbarian</em> (establishing the gritty tone of dungeon delving), and <strong>Jack Vance's</strong> <em>Dying Earth</em> series (which served as the direct blueprint for D&D's "fire and forget" magic system).</p>
                            </div>
                        </div>

                         <div class="history-block">
                            <div class="history-img-container">
                                <img src="White Box.jpg" alt="OD&D White Box">
                                <p style="font-size: 0.8rem; text-align: center; color: #888; margin-top: 5px;">The Original 1974 "White Box"</p>
                            </div>
                            <div class="history-text-container">
                            <h3>1974: The Year Zero</h3>
                                <p>In January 1974, a small company called <strong>Tactical Studies Rules (TSR)</strong> published a boxed set of three booklets that would change gaming forever. It was the first commercially available role-playing game.</p>
                                <p>Before this moment, gaming was competitive: you played to win. <strong>Dungeons & Dragons</strong> introduced a cooperative paradigm where the goal was not to defeat your opponent, but to keep the story alive. The initial print run of 1,000 copies sold out in months, sparking a cultural phenomenon.</p>
                            </div>
                        </div>
                        
            `;
            break;
        case 'Editions':
            htmlContent = `
                <h2>The Evolution of the Game</h2>
                <p class="intro">Dungeons & Dragons has been rewritten five major times. Each edition reflects the era in which it was born.</p>

                <div class="history-block">
                    <div class="history-img-container">
                        
                        <img src="Red Box.jpg" alt="The Red Box">
                    </div>
                    <div class="history-text-container">
                        <h3>1977-1999: The Great Split</h3>
                        <p>Shortly after the original release, the game split into two distinct product lines. <strong>Basic D&D</strong> (starting with the famous "Red Box") was designed for beginners, with simpler rules sold in boxed sets.</p>
                        <p>Simultaneously, <strong>Advanced Dungeons & Dragons (AD&D)</strong> offered a complex, "crunchy" rule set for serious hobbyists. This era introduced the hardback rulebooks we know today: <em>The Player's Handbook</em>, <em>Dungeon Master's Guide</em>, and <em>Monster Manual</em>.</p>
                    </div>
                </div>

                <div class="history-block reverse">
                    <div class="history-img-container">
                        
                        <img src="3rd.jpg" alt="3rd Edition PHB">
                    </div>
                    <div class="history-text-container">
                        <h3>2000: The d20 System</h3>
                        <p>After Wizards of the Coast acquired TSR, they launched <strong>3rd Edition</strong> in 2000. It unified the mechanics: for the first time, rolling high was always better. The "d20 System" became the engine for the entire RPG industry.</p>
                        <p>This era introduced feats, skills, and the <strong>Open Game License (OGL)</strong>, which allowed other companies to make compatible products, leading to a golden age of community content. It was revised to "3.5" in 2003.</p>
                    </div>
                </div>

                <div class="history-block">
                     <div class="history-img-container">
                        
                        <img src="5PHB.jpg" alt="5th Edition Art">
                    </div>
                    <div class="history-text-container">
                        <h3>2008-Present: The Renaissance</h3>
                        <p><strong>4th Edition (2008)</strong> radically changed the game to focus on tactical grid combat and balanced powers. While innovative, it was controversial and divided the fanbase.</p>
                        <p><strong>5th Edition (2014)</strong> returned to the game's roots. It streamlined the math (a concept called "Bounded Accuracy") and emphasized narrative freedom. Fueled by the rise of streaming shows like <em>Critical Role</em>, 5th Edition has become the most popular version in the game's history.</p>
                    </div>
                </div>
            `;
            break;
        case 'Races & Classes':
            htmlContent = `
                <h2>Heroes of the Realm</h2>
                <p class="intro">Before you start your adventure, you must define who you are. Choose your heritage (Race) and your profession (Class).</p>
                
                

                <div class="split-container">
                    <div class="split-col">
                        <h3 class="column-header">Races</h3>
                        <ul class="rpg-list">
                            <li>
                                <strong>Human</strong>
                                <span>Versatile and ambitious. Humans are the most adaptable and common people in most worlds.</span>
                            </li>
                            <li>
                                <strong>Elf</strong>
                                <span>Magical and long-lived. Elves love nature and art, magic and music.</span>
                            </li>
                            <li>
                                <strong>Dwarf</strong>
                                <span>Bold and hardy. Known for their skill in warfare, mining, and metalworking.</span>
                            </li>
                            <li>
                                <strong>Halfling</strong>
                                <span>Small and practical. Halflings love peace, food, and good company, but can show surprising courage.</span>
                            </li>
                            <li>
                                <strong>Tiefling</strong>
                                <span>Heirs to an ancient infernal bloodline, often met with mistrust but capable of great charisma.</span>
                            </li>
                        </ul>
                    </div>

                    <div class="split-col">
                        <h3 class="column-header">Classes</h3>
                        
                        <ul class="rpg-list">
                            <li>
                                <strong>Fighter</strong>
                                <span>A master of martial combat, skilled with a variety of weapons and armor.</span>
                            </li>
                            <li>
                                <strong>Wizard</strong>
                                <span>A scholarly magic-user capable of manipulating the structures of reality.</span>
                            </li>
                            <li>
                                <strong>Rogue</strong>
                                <span>A scoundrel who uses stealth and trickery to overcome obstacles and enemies.</span>
                            </li>
                            <li>
                                <strong>Cleric</strong>
                                <span>A priestly champion who wields divine magic in service of a higher power.</span>
                            </li>
                            <li>
                                <strong>Barbarian</strong>
                                <span>A fierce warrior of primitive background who can enter a battle rage.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            `;
            break;
        case 'Rules':
            htmlContent = `
                <h2>The Laws of the Universe</h2>
                <p class="intro">In this world, your fate is not just decided by your choices, but by the roll of the dice. Here are the core mechanics that govern reality.</p>

                
                <div style="text-align:center; margin-bottom:20px;">
                    <img src="Dice Set.jpg" style="max-width:100%; border-radius:8px; border:1px solid #8b5a2b;" alt="Dice Set">
                </div>

                <div style="text-align:center; margin-bottom: 40px;">
                    <h3>The Core Mechanic</h3>
                    <p>Whenever you attempt an action that has a chance of failure, you roll a 20-sided die.</p>
                    <div class="mechanic-formula">
                        1d20 + Ability Modifier ≥ Difficulty Class (DC)
                    </div>
                </div>

                <div class="rules-grid">
                    
                    <div class="rule-card">
                        <h3>Ability Checks</h3>
                        <p>Used for overcoming obstacles. Trying to climb a wall? Roll Strength. Trying to lie to a guard? Roll Charisma.</p>
                        <p>The DM sets a <strong>DC</strong> (Difficulty Class). Easy is 10, Hard is 20.</p>
                    </div>

                    <div class="rule-card">
                        <h3>Combat</h3>
                        <p>Time slows down. Everyone rolls <strong>Initiative</strong> to determine turn order.</p>
                        <p>On your turn, you can Move and take one Action (like Attack, Cast a Spell, or Hide).</p>
                    </div>

                    <div class="rule-card">
                        <h3>Advantage / Disadvantage</h3>
                        <p>If you have a tactical upper hand, you have <strong>Advantage</strong>: Roll two d20s and take the <em>higher</em> number.</p>
                        <p>If you are hindered, you have <strong>Disadvantage</strong>: Roll two d20s and take the <em>lower</em> number.</p>
                    </div>

                    <div class="rule-card">
                        <h3>Saving Throws</h3>
                        <p>Used to resist effects happening <em>to</em> you.</p>
                        <p>Did a dragon breathe fire on you? Roll Dexterity to dodge. Did you drink poison? Roll Constitution to resist.</p>
                    </div>

                </div>
            `;
            break;
        case 'Create Character':
            htmlContent = `
                <h2>The Forge of Souls</h2>
                <p class="intro">Draft your champion. Their destiny begins with ink and parchment.</p>

                <div class="char-form">
                    
                    <div class="form-group">
                        <label>Character Name</label>
                        <input type="text" class="form-control" placeholder="e.g. Gandalf">
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div class="form-group">
                            <label>Race</label>
                            <select class="form-control">
                                <option>Human</option>
                                <option>Elf</option>
                                <option>Dwarf</option>
                                <option>Halfling</option>
                                <option>Tiefling</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Class</label>
                            <select class="form-control">
                                <option>Fighter</option>
                                <option>Wizard</option>
                                <option>Rogue</option>
                                <option>Cleric</option>
                                <option>Barbarian</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-group">
                        <label>Ability Scores</label>
                        <div class="stats-container">
                            <div class="stat-box"><label>STR</label><input type="text" class="stat-input" id="stat-str" readonly value="-"></div>
                            <div class="stat-box"><label>DEX</label><input type="text" class="stat-input" id="stat-dex" readonly value="-"></div>
                            <div class="stat-box"><label>CON</label><input type="text" class="stat-input" id="stat-con" readonly value="-"></div>
                            <div class="stat-box"><label>INT</label><input type="text" class="stat-input" id="stat-int" readonly value="-"></div>
                            <div class="stat-box"><label>WIS</label><input type="text" class="stat-input" id="stat-wis" readonly value="-"></div>
                            <div class="stat-box"><label>CHA</label><input type="text" class="stat-input" id="stat-cha" readonly value="-"></div>
                            
                            <button class="btn-roll" onclick="rollStats()">🎲 Roll Dice</button>
                        </div>
                    </div>

                    <button class="btn-submit" onclick="saveCharacter()">Finalize Character</button>
                </div>
            `;
            break;
    }

    contentArea.style.opacity = 0;
    setTimeout(() => {
        contentArea.innerHTML = htmlContent;
        contentArea.style.opacity = 1;
        contentArea.scrollTop = 0;
    }, 300);
}

function rollStats() {
    const stats = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

    stats.forEach(stat => {
        const input = document.getElementById(`stat-${stat}`);

        let counter = 0;
        const interval = setInterval(() => {
            input.value = Math.floor(Math.random() * 16) + 3;
            counter++;
            if (counter > 10) {
                clearInterval(interval);
                input.value = Math.floor(Math.random() * 16) + 3;

                if (parseInt(input.value) >= 15) input.style.color = "#00ff00";
                else input.style.color = "#d4af37";
            }
        }, 50);
    });
}

function saveCharacter() {
    alert("Character Saved! Your journey begins...");

    showContent('History');
}