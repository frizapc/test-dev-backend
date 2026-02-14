import fs from 'fs';
import path from 'path';
const filePath = path.resolve('src/data/case.json');

const caseService = {
  getAll() {
    const raw = fs.readFileSync(filePath);
    const parsed = JSON.parse(raw);

    const result = {
      total: 0,
      data: [],
    };

    const categoryMap = {};

    parsed.data.forEach((item) => {
      const { category, code, name, total } = item;

      // total global
      result.total += total;

      // ======================
      // GROUP CATEGORY
      // ======================
      if (!categoryMap[category]) {
        categoryMap[category] = {
          category,
          total: 0,
          data: {},
        };
      }

      categoryMap[category].total += total;

      // ======================
      // GROUP CODE
      // ======================
      if (!categoryMap[category].data[code]) {
        categoryMap[category].data[code] = {
          total: 0,
          data: [],
        };
      }

      categoryMap[category].data[code].total += total;

      // push item name
      categoryMap[category].data[code].data.push({
        name,
        total,
      });
    });

    // ======================
    // SORTING
    // ======================
    Object.values(categoryMap).forEach((category) => {
      // SORT code ascending (H001, H002, S001, S002, dst)
      const sortedCodes = Object.entries(category.data)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .reduce((acc, [code, value]) => {
          // sort name di dalam code
          value.data.sort((a, b) => a.name.localeCompare(b.name));

          acc[code] = value;
          return acc;
        }, {});

      category.data = sortedCodes;

      result.data.push(category);
    });

    return result;
  },
};

export default caseService;