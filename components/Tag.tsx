
import React from 'react';

interface TagProps {
  text: string;
}

const Tag: React.FC<TagProps> = ({ text }) => {
  return (
    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
      {text}
    </span>
  );
};

export default Tag;
