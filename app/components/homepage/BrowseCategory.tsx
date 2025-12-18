"use client";

export default function BrowseCategory() {
  const categories = [
    ["Abstract", "Animals/Wildlife", "The Arts", "Backgrounds/Textures", "Beauty/Fashion", "Buildings/Landmarks"],
    ["Business/Finance", "Celebrities", "Editorial", "Education", "Food and Drink", "Healthcare/Medical"],
    ["Holidays", "Illustrations/Clip-Art", "Industrial", "Interiors", "Miscellaneous", "Nature"],
    ["Objects", "Parks/Outdoor", "People", "Religion", "Science", "Signs/Symbols"],
    ["Sports/Recreation", "Technology", "Transportation", "Vectors", "Vintage"]
  ];

  return (
    <section className="py-16 bg-black/10">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-8">
          <h4 className="text-2xl font-bold text-black/80 uppercase">Browse Image By Category</h4>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
          {categories.map((column, i) => (
            <ul key={i} className="flex flex-col gap-2">
              {column.map((cat) => (
                <li key={cat}>
                  <a href="#" className="text-gray-700 hover:text-primary transition-colors">
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
