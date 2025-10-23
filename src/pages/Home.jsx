import CreateArticleForm from '../components/forms/createArticle.form'
import { PostFeed } from '../components/posts/PostFeed'
import { getPosts } from '../lib/api/posts.api'
import { useEffect, useState } from 'react'
export default function Home() {
    const [posts, setPosts] = useState([])

    const handleSubmit = async (data) => {
        setPosts([...posts, data])
    }
    const fetchPosts = async () => {
        const postsData = await getPosts()
        if (postsData.success) {
            setPosts(postsData.data)
            console.log(postsData.data)
        } else {
            console.error(postsData.message)
        }
    }
    useEffect(() => {
        fetchPosts()
    }, [])

    return (
        <div className="space-y-5 w-full flex flex-col gap-4 justify-center items-center">
            <h1 className="text-2xl font-bold text-white text-center">Blog React + Vite + TailwindCSS</h1>
            <div>
                <CreateArticleForm onSubmit={handleSubmit}/>
            </div>

            {posts.length > 0 ? <PostFeed posts={posts} /> : <div className="text-slate-500 text-center text-2xl font-bold">No hay posteos ...</div>}
           
        </div>
    )
}