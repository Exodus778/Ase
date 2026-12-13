import { Link, Navigate, useParams } from "react-router-dom";
import { posts } from "../data/posts";
import { Picture, NextLink } from "../components/Editorial";
import { Arrow } from "../components/Icons";
export default function Article() {
  const { slug } = useParams();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index < 0) return <Navigate replace to="/blog" />;
  const post = posts[index],
    next = posts[(index + 1) % posts.length];
  return (
    <>
      <header className="posthead">
        <Link to="/blog" className="tag">
          ← Journal {post.category}
        </Link>
        <h1>{post.title}</h1>
        <p>{post.summary}</p>
        <div className="byline">ÀṢẸ Studio {post.date}</div>
      </header>
      <Picture image={post.image} className="panorama" />
      <article className="reading">
        {post.blocks.map(({ tag: Tag, text }, i) => (
          <Tag key={i}>{text}</Tag>
        ))}
        <Link className="textlink" to={post.related}>
          {post.related === "/studio" ? "Meet the studio" : "View the project"}{" "}
          <Arrow />
        </Link>
      </article>
      <NextLink to={`/blog/${next.slug}`}>{next.title}</NextLink>
    </>
  );
}
