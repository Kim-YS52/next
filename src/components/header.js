import React from "react";
import Link from "next/link";
import {headerNav} from "../contants/CommonContext";
import styles from "../assets/css/section/nav.module.css";

export default function Header(){
    return (
        <header id="header">
            <div className="inner">
                <div className="header">
                    <h1><Link href={"/"} className="logo">JECODELAB</Link></h1>
                    <nav>
                        <ul className="gnb">
                            {headerNav.map((nav, key)=>(
                                <li key={key}>
                                    <Link href={nav.url} className={styles.navlink}>{nav.title}</Link>
                                </li>
                            ))}
                        </ul>
                        {/* <ul className="gnb">
                            <li><Link href={"../gallery"} className={styles.navlink}>department</Link></li>
                            <li><Link href={"../gallery"} className={styles.navlink}>gallery</Link></li>
                            <li><Link href={"../gallery"} className={styles.navlink}>youtube</Link></li>
                            <li><Link href={"../gallery"} className={styles.navlink}>community</Link></li>
                            <li><Link href={"../gallery"} className={styles.navlink}>location</Link></li>
                        </ul> */}
                    </nav>
                </div>
            </div>
        </header>
    );
}