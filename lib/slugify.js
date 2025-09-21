// import Blog from '@/models/Blog';

// // Generate a unique slug from a title
// export async function generateUniqueSlug(title) {
//   if (!title) return null;

//   // Basic slug: lowercase, replace spaces/non-alphanumeric with '-', remove extra '-'
//   let slug = title
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, '-')
//     .replace(/^-+|-+$/g, '');

//   // Check for uniqueness, append number if needed
//   let uniqueSlug = slug;
//   let count = 1;
//   while (await Blog.findOne({ slug: uniqueSlug })) {
//     uniqueSlug = `${slug}-${count}`;
//     count++;
//   }

//   return uniqueSlug;
// }








export function generateUniqueSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}






// import Blog from '@/models/Blog';

// export async function generateUniqueSlug(title) {
//   if (!title) return null;

//   let slug = title
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, '-')
//     .replace(/^-+|-+$/g, '');

//   let uniqueSlug = slug;
//   let count = 1;
//   while (await Blog.findOne({ slug: uniqueSlug })) {
//     uniqueSlug = `${slug}-${count}`;
//     count++;
//   }

//   return uniqueSlug;
// }