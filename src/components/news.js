import Link from "next/link";
import Image from "next/image";
import {news} from "../contants/PageContext";

export default function News(){
    return (
        <section id="news">
            <div className="inner">
                <div className="news">
                    <h2>precent news</h2>
                    <ul className="box">
                    {news.map((news,key)=>(
                        <li className={`news_item li${key+1}`} key={key}>
                        <div className="pic">
                            <Image src={news.img} alt={news.name}/>
                        </div>
                        <h3 className="title">
                            <Link href={"./gallery"}>{news.title}</Link>
                        </h3>
                        <p className="desc">{news.desc}</p>
                        </li>      
                    ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}