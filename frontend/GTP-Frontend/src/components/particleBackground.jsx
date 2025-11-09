import React, { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const ParticlesComponent = (props) => {
    const [particleCount, setParticleCount] = useState(120);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        });
    }, []);

    const particlesLoaded = (container) => {
        console.log(container);
    };

    const options = useMemo(
        () => ({
            background: {
                color: {
                    value: "transparent", // keep transparent so gradient shows
                },
            },
            fpsLimit: 120,
            interactivity: {
                events: {
                    onClick: { enable: true, mode: "push" },
                    onHover: { enable: true, mode: "grab" },
                },
                modes: {
                    push: { quantity: 4 },
                    grab: { distance: 150 },
                },
            },
            particles: {
                color: { value: "#FFD700" },
                links: {
                    color: "#F5F5F5",
                    distance: 300,
                    enable: true,
                    opacity: 0.4,
                    width: 1,
                },
                move: {
                    direction: "none",
                    enable: true,
                    outModes: { default: "bounce" },
                    random: true,
                    speed: 1,
                    straight: false,
                },
                number: {
                    density: { enable: true },
                    value: particleCount,
                },
                opacity: { value: 1.0 },
                shape: { type: "circle" },
                size: { value: { min: 2, max: 6 } },
            },
            detectRetina: true,
        }),
        [particleCount]
    );

    return (
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 via-black to-gray-800">
            <Particles id={props.id} init={particlesLoaded} options={options} />
        </div>
    );
};

export default ParticlesComponent;
