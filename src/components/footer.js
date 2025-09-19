import Link from "next/link";
import { footerNav } from "../contants/CommonContext";
import styles from "../assets/css/section/footer.module.css";

export default function Footer(){
    return (
        <footer id="footer">
            <div className="inner">
                <div className="footer">
                    <div className="upper">
                        <h2>JECODELAB</h2>
                        <ul>
                            {footerNav.map((fnav, key)=>(
                                <li key={key}>
                                    <Link href={fnav.url} className={styles.footer_nav}>{fnav.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="lower">
                        <address>
                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. <br />
                            TEL : 031-111-1234 
                            FAX : 031-222-1234    
                        </address>
                        <p>copyright all right reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}