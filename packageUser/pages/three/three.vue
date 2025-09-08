<template>
  <view>
    <canvas 
      type="webgl" 
      id="webgl" 
      style="width: 100%; height: 100vh;"
      @touchstart="handleTouch"
      @touchmove="handleTouch"
      @touchend="handleTouch"
    ></canvas>
  </view>
</template>
<script>
	import { createScopedThreejs } from 'threejs-miniprogram'; // 或从本地文件导入
	
	export default {
	  data() {
	    return {
	      three: null, // Three.js 实例
	      scene: null,
	      camera: null,
	      renderer: null,
	    };
	  },
	  onReady() {
	    this.initThree();
	  },
	  methods: {
	    async initThree() {
	      // 获取 Canvas 节点
	      const query = uni.createSelectorQuery().in(this);
	      query.select('#webgl')
	        .node()
	        .exec((res) => {
	          const canvas = res[0].node;
	          const THREE = createScopedThreejs(canvas); // 初始化 Three.js
	          
	          // 创建场景
	          this.scene = new THREE.Scene();
	          this.scene.background = new THREE.Color(0xe0e0e0);
	
	          // 创建相机
	          this.camera = new THREE.PerspectiveCamera(75, canvas.width / canvas.height, 0.1, 1000);
	          this.camera.position.set(0, 0, 5);
	
	          // 创建渲染器
	          this.renderer = new THREE.WebGLRenderer({ antialias: true });
	          this.renderer.setSize(canvas.width, canvas.height);
	
	          // 添加光源
	          const light = new THREE.AmbientLight(0x777777);
	          this.scene.add(light);
	
	          // 渲染循环
	          const animate = () => {
	            this.renderer.render(this.scene, this.camera);
	            requestAnimationFrame(animate);
	          };
	          animate();
	        });
	    },
	    handleTouch(e) {
	      // 处理触摸事件（如旋转模型）
	    },
	  },
	};
</script>