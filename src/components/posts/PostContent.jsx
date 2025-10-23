import { Pill } from '../pills/Pill'
export const PostContent = ({ post }) => {
    return (
        <div className="flex flex-col gap-2 m-5 space-y-5 ">

            <div className=" bg-slate-500/10 rounded-xl p-5">
                <p className="text-slate-100">{post.content}</p>
            </div>

            <div className="flex flex-row gap-2 px-5 items-center">
                <Pill label={post.category || 'Sin categoría'} variant="secondary" />
                <p className="text-slate-100">Creado el {new Date(post.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="flex gap-2 px-5 flex-wrap">
                {
                    post.tags && post.tags.map((tag) => (
                        <Pill key={tag} label={tag} variant="primary" />
                    ))
                }
            </div>

        </div>
    )
}