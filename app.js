import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = "https://ljimrredguuoibhgukld.supabase.co"
const supabaseKey = "sb_publishable_Ql1Uicx0t9kCQlRddhrKlA_N85GUM-U"

const supabase = createClient(supabaseUrl, supabaseKey)

const memoInput = document.getElementById("memoInput")
const saveBtn = document.getElementById("saveBtn")
const memoList = document.getElementById("memoList")

saveBtn.addEventListener("click", async () => {

  const content = memoInput.value
  const aiRes = await fetch("/api/ai", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ content })
})

const aiData = await aiRes.json()
const analysis = aiData.result

  const { error } = await supabase
    .from("memos")
    .insert([{ content, analysis }])

  if (error) {
    alert("保存失敗")
    console.log(error)
  } else {
    alert("保存しました")
    memoInput.value = ""
    loadMemos()
  }

})

async function loadMemos() {

  const { data, error } = await supabase
    .from("memos")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    console.log(error)
    return
  }

  memoList.innerHTML = data.map(memo => `
    <div class="memoItem">
      <p>${memo.content}</p>
      <small>AIコメント: ${memo.analysis}</small>
      <button onclick="editMemo(${memo.id})">編集</button>
      <button onclick="deleteMemo(${memo.id})">削除</button>
    </div>
  `).join("")

}

async function deleteMemo(id) {
 const ok = confirm("本当に削除しますか？")

  if (!ok) return

  const { error } = await supabase
    .from("memos")
    .delete()
    .eq("id", id)

  if (error) {
    alert("削除失敗")
  } else {
    loadMemos()
  }

}

window.deleteMemo = deleteMemo

async function editMemo(id) {

  const { data } = await supabase
    .from("memos")
    .select("*")
    .eq("id", id)
    .single()

  const newContent = prompt("編集してください", data.content)

  if (!newContent) return

  const { error } = await supabase
    .from("memos")
    .update({ content: newContent })
    .eq("id", id)

  if (error) {
    alert("更新失敗")
  } else {
    loadMemos()
  }

}

window.editMemo = editMemo

loadMemos()