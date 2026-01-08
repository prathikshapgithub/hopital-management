import React, { useState, useEffect } from "react";
import { createScholarship, updateScholarship, fetchDepartments } from "../../../apis/collegeApi";

function ScholarshipForm({ scholarship, onSuccess, onCancel, showCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
    amount: "",
    type: "Merit-Based",
    duration: "Annual",
    maxRecipients: "",
    totalBudget: "",
    eligibilityCriteria: {
      minimumGPA: "",
      minimumPercentage: "",
      familyIncomeLimit: "",
      academicYear: [],
      departments: [],
      gender: "Any",
      nationality: [],
      requiredDocuments: [],
      specialRequirements: ""
    },
    applicationDeadline: "",
    applicationStartDate: "",
    isActive: true,
    requiresInterview: false,
    requiresEssay: false,
    essayTopic: "",
    status: "Active"
  });

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadDepartments();
    if (scholarship) {
      setFormData({
        ...scholarship,
        applicationDeadline: scholarship.applicationDeadline ? new Date(scholarship.applicationDeadline).toISOString().split('T')[0] : "",
        applicationStartDate: scholarship.applicationStartDate ? new Date(scholarship.applicationStartDate).toISOString().split('T')[0] : ""
      });
    }
  }, [scholarship]);

  const loadDepartments = async () => {
    try {
      const response = await fetchDepartments();
      setDepartments(response.data);
    } catch (error) {
      console.error("Error loading departments:", error);
    }
  };

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleArrayChange = (field, value, action) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: action === 'add' 
            ? [...(prev[parent][child] || []), value]
            : (prev[parent][child] || []).filter(item => item !== value)
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: action === 'add' 
          ? [...(prev[field] || []), value]
          : (prev[field] || []).filter(item => item !== value)
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (scholarship) {
        await updateScholarship(scholarship._id, formData);
      } else {
        await createScholarship(formData);
      }
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error saving scholarship:", error);
    } finally {
      setLoading(false);
    }
  };

  const academicYearOptions = ["1st Year", "2nd Year", "3rd Year", "4th Year", "5th Year"];
  const documentOptions = ["Income Certificate", "Caste Certificate", "Disability Certificate", "Sports Certificate", "Academic Transcript", "Recommendation Letter"];

  return (
    <form onSubmit={handleSubmit} style={{ width: "100%" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
        {/* Basic Information */}
        <div>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Scholarship Name *</label>
          <input
            type="text"
            placeholder="Enter scholarship name"
            value={formData.name}
            onChange={e => handleInputChange('name', e.target.value)}
            required
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
            }}
          />
        </div>
        <div>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Scholarship Code</label>
          <input
            type="text"
            placeholder="Auto-generated if empty"
            value={formData.code}
            onChange={e => handleInputChange('code', e.target.value.toUpperCase())}
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
            }}
          />
        </div>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Description</label>
        <textarea
          placeholder="Enter scholarship description"
          value={formData.description}
          onChange={e => handleInputChange('description', e.target.value)}
          rows={3}
          style={{
            width: "100%",
            padding: "0.7rem 1rem",
            borderRadius: 6,
            border: "1px solid #d1d5db",
            fontSize: "1rem",
            resize: "vertical"
          }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
        <div>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Amount ($) *</label>
          <input
            type="number"
            placeholder="Enter amount"
            value={formData.amount}
            onChange={e => handleInputChange('amount', e.target.value)}
            required
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
            }}
          />
        </div>
        <div>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Type *</label>
          <select
            value={formData.type}
            onChange={e => handleInputChange('type', e.target.value)}
            required
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
            }}
          >
            <option value="Merit-Based">Merit-Based</option>
            <option value="Need-Based">Need-Based</option>
            <option value="Sports">Sports</option>
            <option value="Academic Excellence">Academic Excellence</option>
            <option value="Minority">Minority</option>
            <option value="International">International</option>
            <option value="Research">Research</option>
            <option value="Leadership">Leadership</option>
            <option value="Arts">Arts</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Duration</label>
          <select
            value={formData.duration}
            onChange={e => handleInputChange('duration', e.target.value)}
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
            }}
          >
            <option value="One-Time">One-Time</option>
            <option value="Annual">Annual</option>
            <option value="Semester">Semester</option>
            <option value="Monthly">Monthly</option>
          </select>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
        <div>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Max Recipients</label>
          <input
            type="number"
            placeholder="Maximum number of recipients"
            value={formData.maxRecipients}
            onChange={e => handleInputChange('maxRecipients', e.target.value)}
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
            }}
          />
        </div>
        <div>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Total Budget ($)</label>
          <input
            type="number"
            placeholder="Total budget for scholarship"
            value={formData.totalBudget}
            onChange={e => handleInputChange('totalBudget', e.target.value)}
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
            }}
          />
        </div>
      </div>

      {/* Eligibility Criteria Section */}
      <div style={{ 
        background: "#f8fafc", 
        padding: "1rem", 
        borderRadius: 8, 
        marginBottom: "1rem",
        border: "1px solid #e2e8f0"
      }}>
        <h4 style={{ margin: "0 0 1rem 0", color: "#374151" }}>Eligibility Criteria</h4>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Minimum GPA</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="4"
              placeholder="0.00 - 4.00"
              value={formData.eligibilityCriteria.minimumGPA}
              onChange={e => handleInputChange('eligibilityCriteria.minimumGPA', e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Minimum Percentage</label>
            <input
              type="number"
              min="0"
              max="100"
              placeholder="0 - 100"
              value={formData.eligibilityCriteria.minimumPercentage}
              onChange={e => handleInputChange('eligibilityCriteria.minimumPercentage', e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Family Income Limit ($)</label>
            <input
              type="number"
              placeholder="Maximum family income"
              value={formData.eligibilityCriteria.familyIncomeLimit}
              onChange={e => handleInputChange('eligibilityCriteria.familyIncomeLimit', e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Gender</label>
            <select
              value={formData.eligibilityCriteria.gender}
              onChange={e => handleInputChange('eligibilityCriteria.gender', e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            >
              <option value="Any">Any</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Eligible Departments</label>
          <select
            multiple
            value={formData.eligibilityCriteria.departments}
            onChange={e => {
              const selected = Array.from(e.target.selectedOptions, option => option.value);
              handleInputChange('eligibilityCriteria.departments', selected);
            }}
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
              minHeight: "100px"
            }}
          >
            {departments.map(dept => (
              <option key={dept._id} value={dept._id}>
                {dept.name} ({dept.code})
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Eligible Academic Years</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {academicYearOptions.map(year => (
              <label key={year} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <input
                  type="checkbox"
                  checked={formData.eligibilityCriteria.academicYear.includes(year)}
                  onChange={e => {
                    if (e.target.checked) {
                      handleArrayChange('eligibilityCriteria.academicYear', year, 'add');
                    } else {
                      handleArrayChange('eligibilityCriteria.academicYear', year, 'remove');
                    }
                  }}
                />
                {year}
              </label>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Required Documents</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {documentOptions.map(doc => (
              <label key={doc} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <input
                  type="checkbox"
                  checked={formData.eligibilityCriteria.requiredDocuments.includes(doc)}
                  onChange={e => {
                    if (e.target.checked) {
                      handleArrayChange('eligibilityCriteria.requiredDocuments', doc, 'add');
                    } else {
                      handleArrayChange('eligibilityCriteria.requiredDocuments', doc, 'remove');
                    }
                  }}
                />
                {doc}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Special Requirements</label>
          <textarea
            placeholder="Any special requirements or notes"
            value={formData.eligibilityCriteria.specialRequirements}
            onChange={e => handleInputChange('eligibilityCriteria.specialRequirements', e.target.value)}
            rows={2}
            style={{
              width: "100%",
              padding: "0.7rem 1rem",
              borderRadius: 6,
              border: "1px solid #d1d5db",
              fontSize: "1rem",
              resize: "vertical"
            }}
          />
        </div>
      </div>

      {/* Application Process Section */}
      <div style={{ 
        background: "#f0f9ff", 
        padding: "1rem", 
        borderRadius: 8, 
        marginBottom: "1rem",
        border: "1px solid #bae6fd"
      }}>
        <h4 style={{ margin: "0 0 1rem 0", color: "#374151" }}>Application Process</h4>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Application Start Date</label>
            <input
              type="date"
              value={formData.applicationStartDate}
              onChange={e => handleInputChange('applicationStartDate', e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Application Deadline</label>
            <input
              type="date"
              value={formData.applicationDeadline}
              onChange={e => handleInputChange('applicationDeadline', e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
        </div>

        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input
              type="checkbox"
              checked={formData.requiresInterview}
              onChange={e => handleInputChange('requiresInterview', e.target.checked)}
            />
            Requires Interview
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input
              type="checkbox"
              checked={formData.requiresEssay}
              onChange={e => handleInputChange('requiresEssay', e.target.checked)}
            />
            Requires Essay
          </label>
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={e => handleInputChange('isActive', e.target.checked)}
            />
            Active
          </label>
        </div>

        {formData.requiresEssay && (
          <div>
            <label style={{ fontWeight: 500, marginBottom: 4, display: "block" }}>Essay Topic</label>
            <input
              type="text"
              placeholder="Enter essay topic or prompt"
              value={formData.essayTopic}
              onChange={e => handleInputChange('essayTopic', e.target.value)}
              style={{
                width: "100%",
                padding: "0.7rem 1rem",
                borderRadius: 6,
                border: "1px solid #d1d5db",
                fontSize: "1rem",
              }}
            />
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "#ec4899",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            padding: "0.6rem 1.5rem",
            fontWeight: 600,
            fontSize: "1rem",
            cursor: "pointer",
            minWidth: 120,
          }}
        >
          {loading ? "Saving..." : (scholarship ? "Update Scholarship" : "Create Scholarship")}
        </button>
        {showCancel && (
          <button
            type="button"
            onClick={onCancel}
            style={{
              background: "#fff",
              color: "#ec4899",
              border: "1px solid #ec4899",
              borderRadius: 6,
              padding: "0.6rem 1.5rem",
              fontWeight: 600,
              fontSize: "1rem",
              cursor: "pointer",
              minWidth: 100,
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ScholarshipForm;