import Papa from "papaparse";

export function loadChurnData(callback) {
  Papa.parse("/src/data/customer_churn.csv", {
    header: true,
    download: true,
    skipEmptyLines: true,
    complete: (results) => {
      callback(results.data);
    }
  });
}
