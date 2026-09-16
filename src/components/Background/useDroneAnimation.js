"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useDroneAnimation(droneRef) {

    useLayoutEffect(() => {

        if (!droneRef.current) return;

        const drone = droneRef.current;

        const tl = gsap.timeline({

            scrollTrigger:{

                trigger:".website-wrapper",

                start:"top top",

                end:"bottom bottom",

                scrub:1

            }

        });

        tl

        .to(drone,{

            x:500,

            y:-120,

            rotation:12,

            scale:1.1,

            duration:1

        })

        .to(drone,{

            x:1000,

            y:120,

            rotation:-10,

            scale:1.3,

            duration:1

        })

        .to(drone,{

            x:1600,

            y:-80,

            rotation:15,

            scale:1.1,

            duration:1

        })

        .to(drone,{

            x:2200,

            y:180,

            rotation:0,

            scale:.8,

            duration:1

        });

        return ()=>{

            ScrollTrigger.getAll().forEach(t=>t.kill());

        };

    }, [droneRef]);

}