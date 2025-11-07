import React, { useState, useEffect, useContext, useCallback } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: "", content: "" });
  const { token }= useContext(AuthContext);
  // Fetch all posts
  const fetchPosts = useCallback(async () => {
    if (!token) return;
    const res = await axios.get("http://localhost:5000/api/posts",{
    headers: { Authorization: token },
  });
    setPosts(res.data);
  },[token]);

  useEffect(() => {
      fetchPosts();
  }, [fetchPosts]);

  // Create post
  const createPost = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/posts", form,{
      headers:{Authorization: token}
    });
    setForm({ title: "", content: "" });
    fetchPosts();
  };

  // Update post
  const updatePost = async (id) => {
    const newTitle = prompt("Enter new title:");
    if (newTitle) {
      await axios.put(`http://localhost:5000/api/posts/${id}`, { title: newTitle });
      fetchPosts();
    }
  };

  // Delete post
  const deletePost = async (id) => {
    await axios.delete(`http://localhost:5000/api/posts/${id}`,{
      headers:{Authorization: token}
    });
    fetchPosts();
  };

  return (
    <div>
      <h2>Posts (CRUD)</h2>

      <form onSubmit={createPost}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        /><br />
        <textarea
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        /><br />
        <button type="submit">Add Post</button>
      </form>

      <ul>
        {posts.map((p) => (
          <li key={p._id}>
            <b>{p.title}</b> - {p.content}
            <button onClick={() => updatePost(p._id)}>Edit</button>
            <button onClick={() => deletePost(p._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
