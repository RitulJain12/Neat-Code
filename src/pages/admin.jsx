
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = React.useState("problems");
  const [problems, setProblems] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState(null);
  const [editingProblem, setEditingProblem] = React.useState(null);
  const [showEditModal, setShowEditModal] = React.useState(false);
 // const [currentPage, setCurrentPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [hasMore, setHasMore] = React.useState(true);
 // const [problems, setProblems] = React.useState([]);
  
  const fetchProblems = async (page) => {
    try {
      const res = await axios.get(
        `http://localhost:2130/admin/getAllProblem?page=${page}`,
        { withCredentials: true }
      );
  
      const data = res.data.Probs || [];
  
      // If no data → stop further pages
      if (data.length === 0) {
        setHasMore(false);
        return;
      }
  
      setProblems(data);
      setCurrentPage(page);
      setHasMore(true); // more pages exist
  
    } catch (err) {
      alert("There are no Problems Left");
      setHasMore(false);
    }
  };
  
  const handleNextPage = () => {
    if (hasMore) {
      fetchProblems(currentPage + 1);
    }
  };
  
  const handlePrevPage = () => {
    if (currentPage > 1) {
      fetchProblems(currentPage - 1);
      setHasMore(true); // prev page means more pages might exist
    }
  };
  
  React.useEffect(() => {
    if (activeTab === "problems") {
      setCurrentPage(1);
      fetchProblems(1);
    }
  }, [activeTab]);
  
   

  const handleEdit = (problem) => {
    setEditingProblem(problem);
    setShowEditModal(true);
  };

  const handleUpdateProblem = async (updatedData) => {
    try {
      const response = await fetch(
        `http://localhost:2130/admin/update/${editingProblem._id}`,
        {
          method: "PUT",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedData),
        }
      );

      const data = await response.json();
      if (response.ok) {
        setProblems(
          problems.map((p) =>
            p._id === editingProblem._id ? { ...p, ...updatedData } : p
          )
        );
        setShowEditModal(false);
        setEditingProblem(null);
      } else {
        console.error("Update failed:", data.message);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:2130/admin/delete/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      setProblems(problems.filter((p) => p._id !== id));
      setShowDeleteModal(false);
      if (problems.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div style={s.wrapper}>
      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        input:focus, textarea:focus, select:focus { outline: none; }
        @media (max-width: 768px) { .admin-content { padding: 20px !important; } }
      `}</style>

      <div style={s.blur1} />
      <div style={s.blur2} />

      <nav style={s.nav}>
        <div style={s.logo}>NeatCode Admin</div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={s.avatar}>AD</div>
          <span>Admin Panel</span>
        </div>
      </nav>

      <div style={s.tabs}>
        <Tab
          text="📋 Problems"
          active={activeTab === "problems"}
          onClick={() => {
            setActiveTab("problems");
            setCurrentPage(1);
          }}
        />
        <Tab
          text="➕ Create"
          active={activeTab === "create"}
          onClick={() => setActiveTab("create")}
        />
        <Tab
          text="👤 Register"
          active={activeTab === "register"}
          onClick={() => setActiveTab("register")}
        />
      </div>

      <div style={s.content} className="admin-content">
        <AnimatePresence mode="wait">
          {activeTab === "problems" && (
        <ProblemsTab
        key="p"
        problems={problems}
        loading={loading}
        onDelete={(id) => {
          setDeleteTarget(id);
          setShowDeleteModal(true);
        }}
        onEdit={handleEdit}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      
        handleNextPage={handleNextPage}
        handlePrevPage={handlePrevPage}
        hasMore={hasMore}
      />
      
          )}
          {activeTab === "create" && (
            <CreateTab key="c" onSuccess={() => fetchProblems(currentPage)} />
          )}
          {activeTab === "register" && <RegisterTab key="r" />}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showDeleteModal && (
          <DeleteModal
            onConfirm={() => handleDelete(deleteTarget)}
            onCancel={() => setShowDeleteModal(false)}
          />
        )}
        {showEditModal && editingProblem && (
          <EditModal
            problem={editingProblem}
            onSave={handleUpdateProblem}
            onCancel={() => {
              setShowEditModal(false);
              setEditingProblem(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function Tab({ text, active, onClick }) {
  return (
    <motion.button
      style={{ ...s.tab, ...(active ? s.tabActive : {}) }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
    >
      {text}
    </motion.button>
  );
}

function ProblemsTab({
  problems,
  loading,
  onDelete,
  onEdit,
  currentPage,
  totalPages,
  onPageChange,
  handleNextPage,
  handlePrevPage,
  hasMore,
}) {
  if (loading)
    return (
      <div style={{ textAlign: "center", padding: "40px", color: "#999" }}>
        Loading...
      </div>
    );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
    <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
  }}
>
  {/* //<h2 style={s.title}>All Problems ({problems.length})</h2> */}
  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
  <button
    onClick={handlePrevPage}
    disabled={currentPage === 1}
    style={{
      padding: "10px 18px",
      opacity: currentPage === 1 ? 0.4 : 1,
      cursor: currentPage === 1 ? "not-allowed" : "pointer",
      background: "rgba(36,207,166,0.1)",
      border: "1px solid rgba(36,207,166,0.3)",
      borderRadius: "8px",
      color: "rgb(36,207,166)"
    }}
  >
    ← Prev
  </button>

  <span style={{ color: "#ccc" }}>Page {currentPage}</span>

  <button
    onClick={handleNextPage}
    disabled={!hasMore}
    style={{
      padding: "10px 18px",
      opacity: hasMore ? 1 : 0.4,
      cursor: hasMore ? "pointer" : "not-allowed",
      background: "rgba(36,207,166,0.1)",
      border: "1px solid rgba(36,207,166,0.3)",
      borderRadius: "8px",
      color: "rgb(36,207,166)"
    }}
  >
    Next →
  </button>
</div>

</div>


      <div style={s.grid}>
        {problems.map((p, i) => (
          <motion.div
            key={p._id}
            style={s.card}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{
              scale: 1.02,
              boxShadow: "0 0 30px rgba(36,207,166,0.2)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "12px",
              }}
            >
              <h3 style={s.cardTitle}>{p.title}</h3>
              <span
                style={{
                  color:
                    p.difficulty === "Easy"
                      ? "#34c759"
                      : p.difficulty === "Medium"
                      ? "#ff9500"
                      : "#ff3b30",
                  fontWeight: 600,
                }}
              >
                {p.difficulty}
              </span>
            </div>
            <p style={s.cardDesc}>{p.description?.substring(0, 100)}...</p>
            <div
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                margin: "16px 0",
              }}
            >
              {p.tags?.slice(0, 3).map((t, j) => (
                <span key={j} style={s.tag}>
                  {t}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <motion.button
                style={s.editBtn}
                whileHover={{ scale: 1.05 }}
                onClick={() => onEdit(p)}
              >
                ✏️ Edit
              </motion.button>
              <motion.button
                style={s.delBtn}
                whileHover={{ scale: 1.05, backgroundColor: "#ff3b30" }}
                onClick={() => onDelete(p._id)}
              >
                🗑️ Delete
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {problems.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px", color: "#666" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>📝</div>
          <div>No problems found</div>
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </motion.div>
  );
}

function Pagination({ currentPage, totalPages, onPageChange }) {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push("...");
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <motion.div
      style={s.pagination}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <motion.button
        style={{
          ...s.pageBtn,
          ...(currentPage === 1 ? s.pageBtnDisabled : {}),
        }}
        whileHover={currentPage !== 1 ? { scale: 1.05 } : {}}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ← Previous
      </motion.button>

      <div style={s.pageNumbers}>
        {getPageNumbers().map((page, idx) =>
          page === "..." ? (
            <span key={`ellipsis-${idx}`} style={s.ellipsis}>
              ...
            </span>
          ) : (
            <motion.button
              key={page}
              style={{
                ...s.pageNum,
                ...(currentPage === page ? s.pageNumActive : {}),
              }}
              whileHover={currentPage !== page ? { scale: 1.1 } : {}}
              onClick={() => onPageChange(page)}
            >
              {page}
            </motion.button>
          )
        )}
      </div>

      <motion.button
        style={{
          ...s.pageBtn,
          ...(currentPage === totalPages ? s.pageBtnDisabled : {}),
        }}
        whileHover={currentPage !== totalPages ? { scale: 1.05 } : {}}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next →
      </motion.button>
    </motion.div>
  );
}

function CreateTab({ onSuccess }) {
  const [fd, setFd] = React.useState({
    title: "",
    desc: "",
    diff: "Easy",
    tags: "",
    time: "",
    space: "",
    bpLang: "C++",
    bpCode: "",
    solLang: "C++",
    solCode: "",
    vis: [{ input: "", output: "", exp: "" }],
    inv: [{ input: "", output: "" }],
  });
  const [loading, setLoading] = React.useState(false);
  const [msg, setMsg] = React.useState({ type: "", text: "" });

  const submit = async () => {
    setLoading(true);
    setMsg({ type: "", text: "" });
  
    const payload = {
      title: fd.title.trim(),
      description: fd.desc.trim(),
      difficulty: fd.diff,
  
      // EXACT ARRAY format
      tags: fd.tags
        .split(",")
        .map(t => t.trim())
        .filter(Boolean),
  
      // EXACT structure
      BoilerPlate: [
        {
          language: fd.bpLang,
          Boilercode: fd.bpCode
        }
      ],
  
      ReffSolution: [
        {
          language: fd.solLang,
          Fullcode: fd.solCode
        }
      ],
  
      complexity: {
        time: fd.time.trim(),
        space: fd.space.trim()
      },
  
      visibleTestCases: fd.vis.map(tc => ({
        input: tc.input.trim(),
        output: tc.output.trim(),
        explanation: tc.exp?.trim() || ""
      })),
  
      invisibleTestCases: fd.inv.map(tc => ({
        input: tc.input.trim(),
        output: tc.output.trim()
      }))
    };
  
    try {
      const res = await fetch("http://localhost:2130/admin/create", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
  
      const data = await res.json();
  
      if (res.ok) {
        setMsg({ type: "success", text: "Problem created! 🎉" });
  
        // RESET FORM
        setTimeout(() => {
          setFd({
            title: "",
            desc: "",
            diff: "Easy",
            tags: "",
            time: "",
            space: "",
            bpLang: "C++",
            bpCode: "",
            solLang: "C++",
            solCode: "",
            vis: [{ input: "", output: "", exp: "" }],
            inv: [{ input: "", output: "" }]
          });
  
          setMsg({ type: "", text: "" });
          onSuccess();
        }, 1500);
      } else {
        setMsg({ type: "error", text: data.message || "Failed" });
      }
    } catch (error) {
      setMsg({ type: "error", text: "Network error" });
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <h2 style={s.title}>Create New Problem</h2>
      {msg.text && (
        <motion.div
          style={{
            ...s.msg,
            ...(msg.type === "success" ? s.msgSuccess : s.msgError),
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {msg.text}
        </motion.div>
      )}

      <div style={s.form}>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 200px", gap: "20px" }}
        >
          <Inp
            label="Title"
            value={fd.title}
            onChange={(e) => setFd({ ...fd, title: e.target.value })}
            required
          />
          <Sel
            label="Difficulty"
            value={fd.diff}
            onChange={(e) => setFd({ ...fd, diff: e.target.value })}
            opts={["Easy", "Medium", "Hard"]}
          />
        </div>
        <Txt
          label="Description"
          value={fd.desc}
          onChange={(e) => setFd({ ...fd, desc: e.target.value })}
          rows={4}
          required
        />
        <Inp
          label="Tags (comma separated)"
          value={fd.tags}
          onChange={(e) => setFd({ ...fd, tags: e.target.value })}
          placeholder="array, string"
          required
        />
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}
        >
          <Inp
            label="Time Complexity"
            value={fd.time}
            onChange={(e) => setFd({ ...fd, time: e.target.value })}
            placeholder="O(n)"
            required
          />
          <Inp
            label="Space Complexity"
            value={fd.space}
            onChange={(e) => setFd({ ...fd, space: e.target.value })}
            placeholder="O(1)"
            required
          />
        </div>

        <h3 style={s.subtitle}>Boilerplate Code</h3>
        <Sel
          label="Language"
          value={fd.bpLang}
          onChange={(e) => setFd({ ...fd, bpLang: e.target.value })}
          opts={["C++", "Python", "Java"]}
        />
        <Txt
          label="Code"
          value={fd.bpCode}
          onChange={(e) => setFd({ ...fd, bpCode: e.target.value })}
          rows={8}
          mono
          required
        />

        <h3 style={s.subtitle}>Solution</h3>
        <Sel
          label="Language"
          value={fd.solLang}
          onChange={(e) => setFd({ ...fd, solLang: e.target.value })}
          opts={["C++", "Python", "Java"]}
        />
        <Txt
          label="Code"
          value={fd.solCode}
          onChange={(e) => setFd({ ...fd, solCode: e.target.value })}
          rows={8}
          mono
          required
        />

        <h3 style={s.subtitle}>Visible Test Cases</h3>
        {fd.vis.map((tc, i) => (
          <div key={i} style={s.tcBox}>
            <Inp
              label="Input"
              value={tc.input}
              onChange={(e) => {
                const n = [...fd.vis];
                n[i].input = e.target.value;
                setFd({ ...fd, vis: n });
              }}
              required
            />
            <Inp
              label="Output"
              value={tc.output}
              onChange={(e) => {
                const n = [...fd.vis];
                n[i].output = e.target.value;
                setFd({ ...fd, vis: n });
              }}
              required
            />
            <Inp
              label="Explanation"
              value={tc.exp}
              onChange={(e) => {
                const n = [...fd.vis];
                n[i].exp = e.target.value;
                setFd({ ...fd, vis: n });
              }}
            />
          </div>
        ))}
        <motion.button
          type="button"
          style={s.addBtn}
          whileHover={{ scale: 1.02 }}
          onClick={() =>
            setFd({ ...fd, vis: [...fd.vis, { input: "", output: "", exp: "" }] })
          }
        >
          + Add Visible Test
        </motion.button>

        <h3 style={s.subtitle}>Hidden Test Cases</h3>
        {fd.inv.map((tc, i) => (
          <div key={i} style={s.tcBox}>
            <Inp
              label="Input"
              value={tc.input}
              onChange={(e) => {
                const n = [...fd.inv];
                n[i].input = e.target.value;
                setFd({ ...fd, inv: n });
              }}
              required
            />
            <Inp
              label="Output"
              value={tc.output}
              onChange={(e) => {
                const n = [...fd.inv];
                n[i].output = e.target.value;
                setFd({ ...fd, inv: n });
              }}
              required
            />
          </div>
        ))}
        <motion.button
          type="button"
          style={s.addBtn}
          whileHover={{ scale: 1.02 }}
          onClick={() => setFd({ ...fd, inv: [...fd.inv, { input: "", output: "" }] })}
        >
          + Add Hidden Test
        </motion.button>

        <motion.button
          style={{ ...s.subBtn, ...(loading ? s.subBtnDis : {}) }}
          whileHover={
            !loading
              ? { scale: 1.02, boxShadow: "0 0 30px rgba(36,207,166,0.5)" }
              : {}
          }
          disabled={loading}
          onClick={submit}
        >
          {loading ? "Creating..." : "Create Problem"}
        </motion.button>
      </div>
    </motion.div>
  );
}

function RegisterTab() {
  const [fd, setFd] = React.useState({
    firstname: "",
    email: "",
    password: "",
    role: "admin",
  });
  const [loading, setLoading] = React.useState(false);
  const [msg, setMsg] = React.useState({ type: "", text: "" });

  const submit = async () => {
    setLoading(true);
    setMsg({ type: "", text: "" });

    try {
      const res = await fetch("http://localhost:2130/user/adminregister", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fd),
      });
      const data = await res.json();
      console.log(data);
      if (res.ok) {
        setMsg({ type: "success", text: "Admin registered! 🎉" });
        setTimeout(() => {
          setFd({ firstname: "", email: "", password: "", role: "admin" });
          setMsg({ type: "", text: "" });
        }, 2000);
   
      } else {
        setMsg({ type: "error", text: data.message || "Failed" });
      }
    } catch (error) {
      setMsg({ type: "error", text: "Network error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      style={{ maxWidth: "600px", margin: "0 auto" }}
    >
      <div style={s.regCard}>
        <h2 style={s.title}>Register New Admin</h2>
        <p style={{ color: "#999", marginBottom: "24px" }}>
          Create a new admin account
        </p>
        {msg.text && (
          <motion.div
            style={{
              ...s.msg,
              ...(msg.type === "success" ? s.msgSuccess : s.msgError),
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {msg.text}
          </motion.div>
        )}

        <div style={s.form}>
          <Inp
            label="Full Name"
            value={fd.firstname}
            onChange={(e) => setFd({ ...fd, firstname: e.target.value })}
            placeholder="John Doe"
            required
          />
          <Inp
            label="Email"
            type="email"
            value={fd.email}
            onChange={(e) => setFd({ ...fd, email: e.target.value })}
            placeholder="admin@example.com"
            required
          />
          <Inp
            label="Password"
            type="password"
            value={fd.password}
            onChange={(e) => setFd({ ...fd, password: e.target.value })}
            placeholder="Strong password"
            required
          />
          <motion.button
            style={{ ...s.subBtn, ...(loading ? s.subBtnDis : {}) }}
            whileHover={
              !loading
                ? { scale: 1.02, boxShadow: "0 0 30px rgba(36,207,166,0.5)" }
                : {}
            }
            disabled={loading}
            onClick={submit}
          >
            {loading ? "Registering..." : "Register Admin"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function DeleteModal({ onConfirm, onCancel }) {
  return (
    <motion.div
      style={s.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onCancel}
    >
      <motion.div
        style={s.modal}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚠️</div>
        <h3 style={{ fontSize: "24px", marginBottom: "12px" }}>
          Delete Problem?
        </h3>
        <p style={{ color: "#999", marginBottom: "24px" }}>
          This action cannot be undone.
        </p>
        <div style={{ display: "flex", gap: "12px" }}>
          <motion.button
            style={s.cancelBtn}
            whileHover={{ scale: 1.05 }}
            onClick={onCancel}
          >
            Cancel
          </motion.button>
          <motion.button
            style={s.confirmBtn}
            whileHover={{ scale: 1.05, backgroundColor: "#ff1a1a" }}
            onClick={onConfirm}
          >
            Delete
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function EditModal({ problem, onSave, onCancel }) {
  const [fd, setFd] = React.useState({
    title: problem.title,
    desc: problem.description,
    diff: problem.difficulty,
    tags: problem.tags?.join(", ") || "",
    time: problem.complexity?.time || "",
    space: problem.complexity?.space || "",
  });

  // NEW STATES FOR UPDATE (MANDATORY FOR BACKEND)
  const [bp, setBp] = React.useState(
    problem.BoilerPlate || [{ language: "C++", Boilercode: "" }]
  );

  const [sol, setSol] = React.useState(
    problem.ReffSolution || [{ language: "C++", Fullcode: "" }]
  );

  const [vis, setVis] = React.useState(
    problem.visibleTestCases || [{ input: "", output: "", exp: "" }]
  );

  const [inv, setInv] = React.useState(
    problem.invisibleTestCases || [{ input: "", output: "" }]
  );

  const [loading, setLoading] = React.useState(false);

  const submit = async () => {
    setLoading(true);

    const payload = {
      title: fd.title,
      description: fd.desc,
      difficulty: fd.diff,
      tags: fd.tags.split(",").map((t) => t.trim()),
      complexity: { time: fd.time, space: fd.space },

      // REQUIRED BY BACKEND 🔥🔥🔥
      BoilerPlate: bp,
      ReffSolution: sol,
      visibleTestCases: vis,
      invisibleTestCases: inv,
    };

    await onSave(payload);
    setLoading(false);
  };

  return (
    <motion.div
      style={s.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onCancel}
    >
      <motion.div
        style={{
          ...s.modal,
          maxHeight: "80vh",
          overflowY: "auto",
          maxWidth: "700px",
          textAlign: "left",
        }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 style={{ fontSize: "24px", marginBottom: "20px" }}>Edit Problem</h3>

        <div style={s.form}>
          {/* BASIC FIELDS */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 200px", gap: "20px" }}>
            <Inp
              label="Title"
              value={fd.title}
              onChange={(e) => setFd({ ...fd, title: e.target.value })}
            />
            <Sel
              label="Difficulty"
              value={fd.diff}
              onChange={(e) => setFd({ ...fd, diff: e.target.value })}
              opts={["Easy", "Medium", "Hard"]}
            />
          </div>

          <Txt
            label="Description"
            value={fd.desc}
            onChange={(e) => setFd({ ...fd, desc: e.target.value })}
            rows={4}
          />

          <Inp
            label="Tags (comma separated)"
            value={fd.tags}
            onChange={(e) => setFd({ ...fd, tags: e.target.value })}
          />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <Inp
              label="Time Complexity"
              value={fd.time}
              onChange={(e) => setFd({ ...fd, time: e.target.value })}
            />
            <Inp
              label="Space Complexity"
              value={fd.space}
              onChange={(e) => setFd({ ...fd, space: e.target.value })}
            />
          </div>

          {/* 🔥 BOILERPLATE EDIT */}
          <h3 style={s.subtitle}>Boilerplate Code</h3>
          {bp.map((b, i) => (
            <div key={i} style={s.tcBox}>
              <Sel
                label="Language"
                value={b.language}
                onChange={(e) => {
                  const x = [...bp];
                  x[i].language = e.target.value;
                  setBp(x);
                }}
                opts={["C++", "Java", "Python"]}
              />
              <Txt
                label="Boilerplate Code"
                value={b.Boilercode}
                rows={6}
                mono
                onChange={(e) => {
                  const x = [...bp];
                  x[i].Boilercode = e.target.value;
                  setBp(x);
                }}
              />
            </div>
          ))}

          {/* 🔥 SOLUTION EDIT */}
          <h3 style={s.subtitle}>Reference Solution</h3>
          {sol.map((s1, i) => (
            <div key={i} style={s.tcBox}>
              <Sel
                label="Language"
                value={s1.language}
                onChange={(e) => {
                  const x = [...sol];
                  x[i].language = e.target.value;
                  setSol(x);
                }}
                opts={["C++", "Java", "Python"]}
              />
              <Txt
                label="Solution Code"
                value={s1.Fullcode}
                rows={6}
                mono
                onChange={(e) => {
                  const x = [...sol];
                  x[i].Fullcode = e.target.value;
                  setSol(x);
                }}
              />
            </div>
          ))}

          {/* 🔥 VISIBLE TEST CASES */}
          <h3 style={s.subtitle}>Visible Test Cases</h3>
          {vis.map((tc, i) => (
            <div key={i} style={s.tcBox}>
              <Inp
                label="Input"
                value={tc.input}
                onChange={(e) => {
                  const x = [...vis];
                  x[i].input = e.target.value;
                  setVis(x);
                }}
              />
              <Inp
                label="Output"
                value={tc.output}
                onChange={(e) => {
                  const x = [...vis];
                  x[i].output = e.target.value;
                  setVis(x);
                }}
              />
              <Inp
                label="Explanation"
                value={tc.exp}
                onChange={(e) => {
                  const x = [...vis];
                  x[i].exp = e.target.value;
                  setVis(x);
                }}
              />
            </div>
          ))}

          {/* 🔥 INVISIBLE TEST CASES */}
          <h3 style={s.subtitle}>Hidden Test Cases</h3>
          {inv.map((tc, i) => (
            <div key={i} style={s.tcBox}>
              <Inp
                label="Input"
                value={tc.input}
                onChange={(e) => {
                  const x = [...inv];
                  x[i].input = e.target.value;
                  setInv(x);
                }}
              />
              <Inp
                label="Output"
                value={tc.output}
                onChange={(e) => {
                  const x = [...inv];
                  x[i].output = e.target.value;
                  setInv(x);
                }}
              />
            </div>
          ))}

          {/* BUTTONS */}
          <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
            <motion.button
              style={s.cancelBtn}
              whileHover={{ scale: 1.05 }}
              onClick={onCancel}
            >
              Cancel
            </motion.button>

            <motion.button
              style={{ ...s.subBtn, flex: 1, ...(loading ? s.subBtnDis : {}) }}
              whileHover={!loading ? { scale: 1.02 } : {}}
              disabled={loading}
              onClick={submit}
            >
              {loading ? "Updating..." : "Update Problem"}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}




function Inp({ label, value, onChange, type = "text", placeholder, required, mono }) {
  return (
    <div style={s.inpGrp}>
      <label style={s.lbl}>{label}{required && <span style={{color: "#ff3b30"}}>*</span>}</label>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} 
        style={{...s.inp, ...(mono ? {fontFamily: "monospace"} : {})}} required={required} />
    </div>
  );
}



function Txt({ label, value, onChange, rows, placeholder, required, mono }) {
  return (
    <div style={s.inpGrp}>
      <label style={s.lbl}>{label}{required && <span style={{color: "#ff3b30"}}>*</span>}</label>
      <textarea value={value} onChange={onChange} rows={rows} placeholder={placeholder} 
        style={{...s.txtarea, ...(mono ? {fontFamily: "monospace"} : {})}} required={required} />
    </div>
  );
}

function Sel({ label, value, onChange, opts }) {
  return (
    <div style={s.inpGrp}>
      <label style={s.lbl}>{label}</label>
      <select value={value} onChange={onChange} style={s.sel}>
        {opts.map((o, i) => <option key={i} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

const s = {
  wrapper: {minHeight: "100vh", background: "#0D0D0D", color: "white", fontFamily: "Inter, sans-serif", position: "relative"},
  blur1: {position: "fixed", width: "500px", height: "500px", background: "rgba(36,207,166,0.08)", filter: "blur(180px)", 
    top: "10%", left: "10%", animation: "float 10s ease-in-out infinite", pointerEvents: "none", zIndex: 0},
  blur2: {position: "fixed", width: "400px", height: "400px", background: "rgba(36,207,166,0.06)", filter: "blur(150px)", 
    bottom: "10%", right: "10%", animation: "float 12s ease-in-out infinite", pointerEvents: "none", zIndex: 0},
  nav: {display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 40px", 
    borderBottom: "1px solid rgba(255,255,255,0.05)", background: "rgba(13,13,13,0.8)", backdropFilter: "blur(10px)", 
    position: "sticky", top: 0, zIndex: 100},
  logo: {fontSize: "28px", fontWeight: 700, color: "rgb(36,207,166)"},
  avatar: {width: "40px", height: "40px", borderRadius: "50%", 
    background: "linear-gradient(135deg, rgb(36,207,166), rgb(20,150,120))", display: "flex", alignItems: "center", 
    justifyContent: "center", fontWeight: 600, fontSize: "14px"},
  tabs: {display: "flex", gap: "12px", padding: "20px 40px", borderBottom: "1px solid rgba(255,255,255,0.05)", 
    position: "relative", zIndex: 1},
  tab: {padding: "12px 24px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", 
    borderRadius: "50px", color: "#999", cursor: "pointer", fontSize: "15px", fontWeight: 500, transition: "all 0.3s ease"},
  tabActive: {background: "rgb(36,207,166)", color: "#0D0D0D", border: "1px solid rgb(36,207,166)"},
  content: {padding: "40px", maxWidth: "1400px", margin: "0 auto", position: "relative", zIndex: 1},
  title: {fontSize: "32px", fontWeight: 700, marginBottom: "24px", color: "rgb(36,207,166)"},
  grid: {display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "24px"},
  card: {background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", 
    padding: "24px", transition: "all 0.3s ease"},
  cardTitle: {fontSize: "18px", fontWeight: 600, color: "white", flex: 1},
  cardDesc: {fontSize: "14px", color: "#999", lineHeight: "1.6"},
  tag: {padding: "4px 12px", background: "rgba(36,207,166,0.1)", border: "1px solid rgba(36,207,166,0.2)", 
    borderRadius: "12px", fontSize: "12px", color: "rgb(36,207,166)"},
  editBtn: {flex: 1, padding: "10px", background: "rgba(36,207,166,0.1)", border: "1px solid rgba(36,207,166,0.3)", 
    borderRadius: "8px", color: "rgb(36,207,166)", cursor: "pointer", fontSize: "14px", fontWeight: 500, 
    transition: "all 0.3s ease"},
  delBtn: {flex: 1, padding: "10px", background: "rgba(255,59,48,0.1)", border: "1px solid rgba(255,59,48,0.3)", 
    borderRadius: "8px", color: "#ff3b30", cursor: "pointer", fontSize: "14px", fontWeight: 500, transition: "all 0.3s ease"},
  form: {display: "flex", flexDirection: "column", gap: "20px"},
  inpGrp: {display: "flex", flexDirection: "column", gap: "8px"},
  lbl: {fontSize: "14px", fontWeight: 500, color: "#ccc"},
  inp: {padding: "14px 18px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", 
    borderRadius: "12px", color: "white", fontSize: "15px", transition: "all 0.3s ease"},
  txtarea: {padding: "14px 18px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", 
    borderRadius: "12px", color: "white", fontSize: "15px", lineHeight: "1.6", resize: "vertical", transition: "all 0.3s ease"},
  sel: {padding: "14px 18px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", 
    borderRadius: "12px", color: "white", fontSize: "15px", cursor: "pointer"},
  subtitle: {fontSize: "20px", fontWeight: 600, marginTop: "16px", marginBottom: "8px", color: "rgb(36,207,166)"},
  tcBox: {background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "12px", 
    padding: "16px", display: "flex", flexDirection: "column", gap: "12px"},
  addBtn: {padding: "12px", background: "rgba(36,207,166,0.1)", border: "1px solid rgba(36,207,166,0.3)", 
    borderRadius: "8px", color: "rgb(36,207,166)", cursor: "pointer", fontSize: "14px", fontWeight: 500, 
    transition: "all 0.3s ease"},
  subBtn: {padding: "16px", background: "rgb(36,207,166)", border: "none", borderRadius: "12px", color: "#0D0D0D", 
    fontSize: "16px", fontWeight: 600, cursor: "pointer", marginTop: "16px", transition: "all 0.3s ease"},
  subBtnDis: {opacity: 0.6, cursor: "not-allowed"},
  msg: {padding: "14px", borderRadius: "12px", marginBottom: "20px", fontSize: "14px", textAlign: "center"},
  msgSuccess: {background: "rgba(52,199,89,0.1)", border: "1px solid rgba(52,199,89,0.3)", color: "#34c759"},
  msgError: {background: "rgba(255,59,48,0.1)", border: "1px solid rgba(255,59,48,0.3)", color: "#ff3b30"},
  regCard: {background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "20px", 
    padding: "40px"},
  overlay: {position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.8)", 
    backdropFilter: "blur(10px)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000},
  modal: {background: "rgba(13,13,13,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "20px", 
    padding: "40px", maxWidth: "500px", textAlign: "center"},
  cancelBtn: {flex: 1, padding: "12px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", 
    borderRadius: "8px", color: "white", cursor: "pointer", fontSize: "15px", fontWeight: 500, transition: "all 0.3s ease"},
  confirmBtn: {flex: 1, padding: "12px", background: "#ff3b30", border: "none", borderRadius: "8px", color: "white", 
    cursor: "pointer", fontSize: "15px", fontWeight: 500, transition: "all 0.3s ease"},
  pagination: {display: "flex", justifyContent: "center", alignItems: "center", gap: "20px", marginTop: "40px", 
    padding: "20px 0"},
  pageBtn: {padding: "12px 24px", background: "rgba(36,207,166,0.1)", border: "1px solid rgba(36,207,166,0.3)", 
    borderRadius: "8px", color: "rgb(36,207,166)", cursor: "pointer", fontSize: "14px", fontWeight: 500, 
    transition: "all 0.3s ease"},
    pageBtnDisabled: {opacity: 0.4, cursor: "not-allowed"},
  pageNumbers: {display: "flex", gap: "8px", alignItems: "center"},
  pageNum: {width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", 
    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", 
    color: "#999", cursor: "pointer", fontSize: "14px", fontWeight: 500, transition: "all 0.3s ease"},
  pageNumActive: {background: "rgb(36,207,166)", color: "#0D0D0D", border: "1px solid rgb(36,207,166)"},

  
};


