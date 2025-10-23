import Post from './Post'
export const PostFeed = ({ posts }) => {
    return (
        <div className="grid grid-cols-1 gap-10 ">
            {posts.map((post, i) => (
                <div className="col-span-1 w-full px-5   " key={i}>
                    <Post post={post} />
                </div>
            ))}
        </div>
    )
}