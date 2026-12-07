
"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import styles from "./WhoWeAre.module.css";

gsap.registerPlugin(ScrollTrigger);

const q = (name: string) => `.${styles[name]}`;

const services = [
  { letter: "M", name: "Maintenance" },
  { letter: "R", name: "Repair" },
  { letter: "O", name: "Overhaul" },
];

export default function WhoWeAre() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: q("mro-hero"),
          start: "top 75%",
        },
      });

      tl.from(q("mro-letter"), {
        yPercent: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
      })
        .from(
          q("mro-service-name"),
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          q("orange-line"),
          {
            scaleX: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          q("hero-copy"),
          {
            x: 60,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.9"
        )
        .from(
          q("hero-button"),
          {
            opacity: 0,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.75"
        )
        .from(
          q("graveyard"),
          {
            yPercent: 40,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=1"
        );

      gsap.to(q("bats"), {
        y: 10,
        x: 8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={root} className={styles["mro-page"]}>
      <section className={styles["mro-hero"]}>
        <div className={styles["hero-container"]}>
          {/* LEFT: M R O */}

          <div className={styles["hero-left"]}>
            <div className={styles["mro-letters"]}>
              {services.map((s, i) => (
                <div
                  className={styles["mro-item-wrap"]}
                  key={s.letter}
                >
                  {i > 0 && (
                    <div className={styles["mro-divider"]} />
                  )}

                  <div className={styles["mro-item"]}>
                    <div className={styles["letter-mask"]}>
                      {s.letter === "O" ? (
                        <span
                          className={`${styles["mro-letter"]} ${styles["pumpkin-o"]}`}
                        >
                          <Image
                            src="/wi.png"
                            width={1450}
                            height={1530}
                            sizes="200px"
                            alt="O"
                          />
                        </span>
                      ) : (
                        <span className={styles["mro-letter"]}>
                          {s.letter}
                        </span>
                      )}
                    </div>

                    <span className={styles["mro-service-name"]}>
                      {s.name}
                    </span>

                    <span className={styles["orange-line"]} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: CONTENT + BUTTON */}

          <div className={styles["hero-right"]}>
            <p className={styles["hero-copy"]}>
              Alpha Aircraft Systems performs repair and overhaul
              services on a wide range of aircraft parts, including
              generators, hydraulic and pneumatic units, CSD&apos;s,
              and fuel system related parts, among others. An important
              and growing part of the company&apos;s business is
              dedicated to APU repair and overhaul services, which
              the company began in 2009. Currently the company
              specializes in the GTCP85, GTCP36, TSCP700 and APS2000
              series APU&apos;s, with an extensive parts inventory
              for all variants of these models. Alpha performs field
              service and training for its APU clients. The company
              also has APU&apos;s for sale, exchange and lease on
              short notice.
            </p>

            <a
              href="/fuel-systems-fuel-flow-transmitter"
              className={styles["hero-button"]}
            >
              <span>EXPLORE SERVICES</span>

              <ArrowUpRight
                size={16}
                strokeWidth={1.8}
              />
            </a>
          </div>
        </div>

        {/* RESPONSIVE BOTTOM MOUNTAIN IMAGE */}

        <div className={styles["graveyard-wrapper"]}>
          <Image
            src="/MRO-snow_mountain (1).png"
            width={6124}
            height={1592}
            sizes="100vw"
            alt="MRO Snow Mountain"
            className={styles["graveyard"]}
            priority
          />
        </div>
      </section>
    </main>
  );
}
