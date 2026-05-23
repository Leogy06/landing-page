import PostPage from '@/components/Sanity/individual/Individual'
import { useParams } from 'next/navigation'
import React from 'react'

const IndividualPage = () => {
    const params = useParams();
  return (
    <div>
      <PostPage params={Promise.resolve({ slug: params.slug as string })} />
    </div>
  );
}

export default IndividualPage