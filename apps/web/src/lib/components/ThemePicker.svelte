<script lang="ts">
  let current = $state(
    typeof localStorage !== "undefined"
      ? (localStorage.getItem("theme") ?? "default")
      : "default",
  );

  function setTheme(e: Event) {
    const id = (e.target as HTMLSelectElement).value;
    current = id;
    localStorage.setItem("theme", id);
    if (id === "default") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", id);
    }
  }
</script>

<select value={current} onchange={setTheme}>
  <option value="default">default</option>
  <option value="nike">nike</option>
  <option value="converse">converse</option>
  <option value="birkenstock">birkenstock</option>
  <option value="salomon">salomon</option>
  <option value="gucci">gucci</option>
</select>

<style>
  select {
    width: 100%;
    font-size: 0.8rem;
    padding: 0.375rem 0.5rem;
    border-radius: 6px;
    border: 1px solid color-mix(in srgb, var(--color) 20%, transparent);
    background: var(--bg);
    color: var(--color);
    cursor: pointer;
  }
</style>
