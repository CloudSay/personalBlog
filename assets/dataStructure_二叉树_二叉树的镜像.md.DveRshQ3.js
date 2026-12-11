import{_ as a,o as i,c as n,a2 as t}from"./chunks/framework.B1A1-Rhh.js";const c=JSON.parse('{"title":"二叉树的镜像","description":"","frontmatter":{"title":"二叉树的镜像"},"headers":[],"relativePath":"dataStructure/二叉树/二叉树的镜像.md","filePath":"dataStructure/二叉树/二叉树的镜像.md","lastUpdated":1613642514000}'),p={name:"dataStructure/二叉树/二叉树的镜像.md"};function l(e,s,h,r,k,o){return i(),n("div",null,[...s[0]||(s[0]=[t(`<h2 id="题目" tabindex="-1">题目 <a class="header-anchor" href="#题目" aria-label="Permalink to &quot;题目&quot;">​</a></h2><p>操作给定的二叉树，将其变换为源二叉树的镜像。</p><div class="language- vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang"></span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>       源二叉树 </span></span>
<span class="line"><span>    	    8</span></span>
<span class="line"><span>    	   /  \\</span></span>
<span class="line"><span>    	  6   10</span></span>
<span class="line"><span>    	 / \\  / \\</span></span>
<span class="line"><span>    	5  7 9 11</span></span>
<span class="line"><span>    	镜像二叉树</span></span>
<span class="line"><span>    	    8</span></span>
<span class="line"><span>    	   /  \\</span></span>
<span class="line"><span>    	  10   6</span></span>
<span class="line"><span>    	 / \\  / \\</span></span>
<span class="line"><span>    	11 9 7  5</span></span></code></pre></div><h2 id="_1-2-解题思路" tabindex="-1">1.2 解题思路 <a class="header-anchor" href="#_1-2-解题思路" aria-label="Permalink to &quot;1.2 解题思路&quot;">​</a></h2><p>递归交换二叉树所有节点左右节点的位置。</p><h2 id="_1-3-代码" tabindex="-1">1.3 代码 <a class="header-anchor" href="#_1-3-代码" aria-label="Permalink to &quot;1.3 代码&quot;">​</a></h2><div class="language-js vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">function</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> Mirror</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">root</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">{</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    if</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(root){</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">        const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> temp</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> root.right;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">        root.right </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> root.left;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">        root.left </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> temp;</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">        Mirror</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(root.right);</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">        Mirror</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(root.left);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span></code></pre></div><h2 id="考察点" tabindex="-1">考察点 <a class="header-anchor" href="#考察点" aria-label="Permalink to &quot;考察点&quot;">​</a></h2><ul><li>二叉树</li><li>抽象问题形象化</li></ul>`,9)])])}const E=a(p,[["render",l]]);export{c as __pageData,E as default};
