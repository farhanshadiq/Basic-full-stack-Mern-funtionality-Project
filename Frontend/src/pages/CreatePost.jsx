import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {
    const [image, setImage] = useState(null);
    const [caption, setCaption] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!image || !caption) return;

        setLoading(true);
        const formData = new FormData();
        formData.append('image', image);
        formData.append('caption', caption);

        try {
            await axios.post('http://localhost:3000/create-post', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            navigate('/feed');
        } catch (err) {
            console.error('Error creating post:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className='create-post-section'>
            <h1>Create Post</h1>

            <form onSubmit={handleSubmit}>
                <input 
                    type="file" 
                    name="image" 
                    accept='image/*' 
                    onChange={(e) => setImage(e.target.files[0])} 
                    required 
                />

                <input 
                    type="text" 
                    name="caption" 
                    placeholder='Enter caption' 
                    value={caption} 
                    onChange={(e) => setCaption(e.target.value)} 
                    required 
                />

                <button type="submit" disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit'}
                </button>
            </form>
        </section>
    );
};

export default CreatePost;