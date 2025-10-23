import { Card, CardTitle, CardContent } from '../Card'
import {PostContent} from './PostContent'
export default function Post({ post }) {
    return (
        <Card >
            <div className="flex flex-col gap-2 w-full h-full">
                <CardTitle title={post.title} />  
                
                <div className="flex flex-row gap-2 justify-center items-center">
                    <img src={post.image || 'https://d8iqbmvu05s9c.cloudfront.net/ajprhqgqg1otf7d5sm7u3brf27gv'} alt={post.title} className="w-60 h-60 object-cover rounded-3xl" />
                </div>
                <div className="flex flex-col gap-2">
                    
                    <CardContent>
                        <PostContent post={post} />
                    </CardContent>
                </div>
            </div>
        </Card>
    );
}