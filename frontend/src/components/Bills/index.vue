<template lang="pug" src="./template.pug"></template>
<script lang="ts" src="./script.ts"></script>

}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.card-header h3 {
  margin: 0;
  color: #333;
  font-size: 18px;
  font-weight: 600;
  flex: 1;
}

.toggle-details {
  padding: 4px 8px;
  background: none;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.2s;
}

.toggle-details:hover {
  background-color: #f5f5f5;
}

.card-details {
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.detail-section {
  margin-bottom: 12px;
}

.detail-section h5 {
  margin: 0 0 8px 0;
  color: #007bff;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.detail-item {
  font-size: 13px;
  color: #666;
  margin-bottom: 4px;
}

.detail-item strong {
  color: #333;
  font-weight: 600;
}

.card-content {
  margin-bottom: 15px;
}

.card-content p {
  margin: 8px 0;
  color: #666;
  font-size: 14px;
  line-height: 1.6;
}

.card-content strong {
  color: #333;
  font-weight: 600;
}

.bill-id {
  font-size: 12px !important;
  color: #999 !important;
  margin-top: 10px !important;
}

.card-actions {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.card-actions .btn {
  flex: 1;
  text-align: center;
}

/* Typography */
h1, h2, h3 {
  color: #333;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>
