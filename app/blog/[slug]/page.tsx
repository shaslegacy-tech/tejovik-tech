import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { articles } from "@/lib/blog";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, organizationId, siteUrl } from "@/lib/seo";
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params;
 const article=articles.find(item=>item.slug===slug);
 if(!article) return {title:"Insight not found",robots:{index:false,follow:false}};
 return {
  title:article.title,
  description:article.excerpt,
  alternates:{canonical:`/blog/${slug}`},
  openGraph:{title:article.title,description:article.excerpt,url:`/blog/${slug}`,type:"article"},
  twitter:{card:"summary_large_image",title:article.title,description:article.excerpt,images:["/og.png"]},
 };
}
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const article=articles.find(a=>a.slug===slug);if(!article)notFound();const related=articles.filter(a=>a.slug!==slug).slice(0,2);return <main className="insight-article-page"><JsonLd data={{"@context":"https://schema.org","@graph":[{"@type":"BlogPosting","headline":article.title,"description":article.excerpt,"url":`${siteUrl}/blog/${slug}`,"inLanguage":"en-IN","author":{"@id":organizationId},"publisher":{"@id":organizationId},"keywords":article.tags.join(", ")},breadcrumbSchema([{name:"Home",path:"/"},{name:"Insights",path:"/blog"},{name:article.title,path:`/blog/${slug}`}])]}}/><section className="insight-article-hero"><div className="insights-container"><Link href="/blog" className="insight-back"><ArrowLeft size={15}/> Back to Insights</Link><div className="insight-article-heading"><span className="insights-category">{article.category}</span><h1>{article.title}</h1><p>{article.excerpt}</p><div className="insights-article-meta"><span>{article.date}</span><span><Clock3 size={14}/>{article.readTime}</span></div></div></div></section><section className="insight-article-body"><div className="insight-article-layout"><article><div className={`insight-article-cover ${article.accent}`}><span>TEJOVIK / INSIGHTS</span><strong>{article.category}<br/><i>FIELD NOTES</i></strong><small>Ideas into meaningful digital outcomes.</small></div><p className="insight-article-intro">{article.intro}</p>{article.sections.map((s,i)=><section id={`section-${i}`} key={s.heading}><span className="insight-section-number">0{i+1} / PERSPECTIVE</span><h2>{s.heading}</h2>{s.body.map((p,j)=><p key={j}>{p}</p>)}</section>)}<div className="insight-tags">{article.tags.map(t=><span key={t}>{t}</span>)}</div><div className="insight-article-end"><strong>Building something similar?</strong><p>Let’s discuss the product, workflow or engineering challenge you’re working on.</p><Link href="/contact">Talk to TejoVik <ArrowRight size={16}/></Link></div></article><aside><span>IN THIS ARTICLE</span>{article.sections.map((s,i)=><a key={s.heading} href={`#section-${i}`}>{s.heading}</a>)}<div className="insight-aside-cta"><b>Have a project in mind?</b><p>Let’s explore the right solution together.</p><Link href="/contact">Start a project <ArrowRight size={14}/></Link></div></aside></div></section><section className="insight-related"><div className="insights-container"><div className="insights-section-kicker">KEEP EXPLORING</div><h2>More from TejoVik</h2><div className="insight-related-grid">{related.map(a=><Link href={`/blog/${a.slug}`} key={a.slug}><span>{a.category}</span><b>{a.title}</b><small>{a.readTime} <ArrowRight size={14}/></small></Link>)}</div></div></section></main>}
