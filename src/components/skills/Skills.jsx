import { skills } from "../../data/skills";

function Skills() {
    return (
        <section className="section">
            <div className="container">

                <h2 className="section-title">Skills</h2>

                <div className="skills-grid">
                    {Object.entries(skills).map(([category, items]) => (
                        <div key={category} className="skill-group">

                            <h3 className="skill-title">{category}</h3>

                            <div className="card skill-card">
                                {items.map((item) => (
                                    <p key={item}>{item}</p>
                                ))}
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Skills;