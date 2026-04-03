import React, { use } from 'react';

const Comments = ({commentsPromise}) => {

    const comments=use(commentsPromise)
   
    return (
        <div>
            <h4>Comments:{comments.length}</h4>
        </div>
    );
};

export default Comments;