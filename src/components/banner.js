import Link from "next/link";
import styles from "../assets/css/section/banner.module.css";

export default function Banner (){
    return (
        <section id="banner">
            <div className="inner">
                <div className="banner">
                    <div className="text_wrap">
                        <h2>INNOVATION</h2>
                        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                        Voluptatem nemo natus debitis molestias autem, numquam, sit sapiente dignissimos voluptates 
                            dolorum neque esse fugiat error illum excepturi non modi sunt impedit.
                        </p>
                        <Link href={"./community"} className={styles.bannerlink}>view detail</Link>
                    </div>
                </div>
            </div>  
        </section>
    );
}