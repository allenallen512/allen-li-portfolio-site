
interface ProjectTagsProps {
  tags: string[];
}

const ProjectTags = ({ tags }: ProjectTagsProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <span
          key={index}
          className="glass-chip text-xs font-medium px-3 py-1"
        >
          {tag}
        </span>
      ))}
    </div>
  );
};

export default ProjectTags;
