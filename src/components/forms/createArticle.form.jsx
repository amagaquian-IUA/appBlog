import { useState } from 'react'
import { Card, CardTitle, CardContent } from '../Card'
import { Input, InputFile } from '../base/Input'
import { TextArea } from '../base/TextArea'
import { Button } from '../base/Button'
import { Select } from '../base/Select'
import { getCategories } from '../../lib/api/categories.api'
import { createPost } from '../../lib/api/posts.api'
import { useEffect } from 'react'
import { tagsFormatter } from '../../lib/utils/tags'


export default function CreateArticleForm({ onSubmit }) {
    const [categories, setCategories] = useState([])
    const [data, setData] = useState({
        title: '',
        content: '',
        image: '',
        category: '',
        tags: [],
        createdAt: new Date(),
    })


    const fetchCategories = async () => {
        const data = await getCategories()
        setCategories(data)
    }

    useEffect(() => {
        fetchCategories()
    }, [])


    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    

    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log('Datos del formulario:', data)
        
        try {
            const formattedTags = tagsFormatter(data.tags)
            console.log('Datos del formulario formateados:', {
                ...data,
                tags: formattedTags,
            })
            const result = await createPost({
                ...data,
                tags: formattedTags,
            })
            if (result.success) {
                setData({
                    title: '',
                    content: '',
                    image: '',
                    category: '',
                    tags: [],
                    createdAt: new Date(),
                })
                alert('¡Post creado exitosamente!')
                onSubmit(result.data)
            } else {
                console.error('Error al crear el post:', result.message)
                alert('Error al crear el post: ' + result.message)
            }
        } catch (error) {
            console.error('Error inesperado:', error)
            alert('Error inesperado al crear el post')
        }
    }
    return (
        <>
            {categories.length === 0 ? <div className="text-white text-center text-2xl font-bold">Cargando categorías...</div> : (
            <Card>
                <CardContent>
                    <form onSubmit={handleSubmit} className="flex flex-col space-y-5 p-2 max-w-2xl mx-auto">
                        <div className="grid grid-cols-4 gap-15">
                            <div className="md:col-span-2 col-span-4 flex flex-col gap-2 order-1">
                                <Input type="text" placeholder="Título" name="title" value={data.title} onChange={handleChange} />
                                <TextArea placeholder="Contenido" name="content" value={data.content} onChange={handleChange} />
                            </div>
                            <div className="md:col-span-2 col-span-4 flex flex-col gap-2 order-3">
                                <InputFile name="image" value={data.image} onChange={handleChange} />
                                <Select options={categories} name="category" value={data.category} onChange={handleChange} />
                                <Input type="text" placeholder="Tags" name="tags" value={data.tags} onChange={handleChange} />
                            </div>
                        </div>
                        <div className="col-span-2 flex flex-col gap-2 order-4">
                            <Button type="submit" variant="primary">
                                Crear Artículo
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
            )}
        </>
    )
}