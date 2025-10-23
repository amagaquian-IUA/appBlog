export const createPost = async (post) => {
    try {
        const existingPosts = JSON.parse(localStorage.getItem('posts') || '[]')
        const newPost = {
            ...post,
            id: Date.now().toString(),
            createdAt: new Date().toISOString()
        }
        
        const updatedPosts = [...existingPosts, newPost]
        
        localStorage.setItem('posts', JSON.stringify(updatedPosts))
        
        return {
            success: true,
            data: newPost,
            message: 'Post creado exitosamente'
        }
    } catch (error) {
        console.error('Error al crear el post:', error)
        return {
            success: false,
            error: error.message,
            message: 'Error al crear el post'
        }
    }
}

export const getPosts = async () => {
    try {
        const posts = JSON.parse(localStorage.getItem('posts') || '[]')
        return {
            success: true,
            data: posts,
            message: 'Posts obtenidos exitosamente'
        }
    } catch (error) {
        console.error('Error al obtener los posts:', error)
        return {
            success: false,
            error: error.message,
            message: 'Error al obtener los posts'
        }
    }
}