import React, { useState, useEffect } from "react";
import axios from "axios";

const Feed = () => {
    const [posts, setPosts] = useState([
        {
            _id: 1,
            image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop",
            caption: "Hello guys ",
        }
    ]);

    useEffect(() => {
        axios.get("http://localhost:3000/posts")
            .then((res) => {
                setPosts(res.data.posts);
            })
            .catch((err) => {
                console.log("Error fetching posts:", err);
            });
    }, []);

    return (
        <section className="feed-section">
            {posts.map((post) => (
                <div key={post._id} className="post">
                    {post.image ? <img src={post.image || null} alt="post" /> : null}
                    <p>{post.caption}</p>
                </div>
            ))}
        </section>
    );
};

export default Feed;