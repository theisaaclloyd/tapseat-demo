interface TableNodeProps {
  data: {
    width: number;
    height: number;
  };
}

const TableNode = ({ data }: TableNodeProps) => (
  <div className="relative">
    <div
      style={{
        width: `${data.width}px`,
        height: `${data.height}px`,
      }}
      className="
        bg-slate-800/90
        rounded-3xl
        border border-slate-700
        shadow-xl
        backdrop-blur-md
        transition-all duration-300
        hover:shadow-2xl
        hover:bg-slate-800/95
      "
    />
  </div>
);

export default TableNode;