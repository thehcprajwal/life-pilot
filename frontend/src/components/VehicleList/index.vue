<template lang="pug" src="./template.pug"></template>
<script lang="ts" src="./script.ts"></script>
<style scoped>
.vehicle-list {
  padding: 2rem;
  margin: 0 auto;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.list-header h2 {
  font-size: 1.75rem;
  color: #333;
  margin: 0;
}

.sort-controls {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.sort-label {
  font-weight: 600;
  color: #666;
}

.sort-select {
  padding: 0.5rem 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.95rem;
  cursor: pointer;
  background-color: white;
}

.sort-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1.1rem;
  transition: all 0.2s;
}

.sort-btn:hover {
  background-color: #f5f5f5;
  border-color: #999;
}

.table-container {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow-x: auto;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.empty-state {
  padding: 3rem 1rem;
  text-align: center;
  color: #999;
  font-size: 1.1rem;
}

.vehicles-table {
  width: 100%;
  border-collapse: collapse;
}

.vehicles-table thead {
  background-color: #f5f5f5;
  border-bottom: 2px solid #ddd;
}

.vehicles-table thead th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: #333;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.vehicles-table tbody tr {
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.2s;
}

.vehicles-table tbody tr:hover {
  background-color: #f9f9f9;
}

.vehicles-table tbody td {
  padding: 1rem;
  color: #333;
  font-size: 0.95rem;
}

.vehicle-name {
  font-weight: 600;
  color: #2196f3;
}

.action-btns {
  display: flex;
  gap: 0.5rem;
}

.btn-view,
.btn-delete {
  padding: 0.4rem 0.8rem;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85rem;
  text-decoration: none;
  display: inline-block;
  text-align: center;
  transition: all 0.2s;
}

.btn-view:hover {
  background-color: #e3f2fd;
  border-color: #2196f3;
  color: #2196f3;
}

.btn-delete:hover {
  background-color: #ffebee;
  border-color: #f44336;
  color: #f44336;
}
</style>
