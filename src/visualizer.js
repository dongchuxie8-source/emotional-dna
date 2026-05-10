// Three.js 可视化
const Visualizer = {
    scene: null,
    camera: null,
    renderer: null,
    controls: null,
    dnaGroup: null,
    particleSystem: null,
    animationId: null,
    params: null,
    
    // 初始化场景
    init(params) {
        try {
            console.log('Visualizer.init 开始，参数:', params);
            this.params = params;
            const container = document.getElementById('canvas-container');
            
            if (!container) {
            throw new Error('找不到canvas-container元素');
            }
            console.log('容器元素找到');
            
            // 检查THREE对象
            if (typeof THREE === 'undefined') {
                throw new Error('THREE对象未定义');
            }
            console.log('THREE对象存在');
            
      // 创建场景
            this.scene = new THREE.Scene();
          this.scene.background = new THREE.Color(0x0a0e27);
            this.scene.fog = new THREE.Fog(0x0a0e27, 50, 200);
          console.log('场景创建完成');
            
            // 创建相机
            this.camera = new THREE.PerspectiveCamera(
                60,
                window.innerWidth / window.innerHeight,
                0.1,
                1000
            );
         this.camera.position.set(20, params.length / 2, 30);
            this.camera.lookAt(0, params.length / 2, 0);
            console.log('相机创建完成');
            
            // 创建渲染器
            this.renderer = new THREE.WebGLRenderer({ 
                antialias: true,
                alpha: true 
            });
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.renderer.setPixelRatio(window.devicePixelRatio);
            container.appendChild(this.renderer.domElement);
            console.log('渲染器创建完成');
            
            // 添加轨道控制
            // 检查OrbitControls是否存在
            if (typeof THREE.OrbitControls === 'undefined') {
                console.warn('THREE.OrbitControls未定义，尝试使用全局OrbitControls');
         if (typeof OrbitControls !== 'undefined') {
                    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
             } else {
                    console.error('OrbitControls完全未加载，将禁用轨道控制');
                    this.controls = null;
                }
            } else {
             this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
            }
            
            if (this.controls) {
                this.controls.enableDamping = true;
         this.controls.dampingFactor = 0.05;
            this.controls.autoRotate = true;
                this.controls.autoRotateSpeed = params.animationSpeed * 0.5;
                this.controls.target.set(0, params.length / 2, 0);
                console.log('轨道控制创建完成');
            } else {
                console.warn('轨道控制未启用，将使用基本相机');
          }
            
            // 添加光照
            this.addLights();
            console.log('光照添加完成');
          
            // 窗口大小调整
            window.addEventListener('resize', () => this.onWindowResize());
            
        console.log('Visualizer.init 完成');
        } catch (error) {
       console.error('Visualizer.init 失败:', error);
            throw error;
        }
    },
    
    // 添加光照
    addLights() {
        // 环境光
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);
        
        // 主光源
        const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
        mainLight.position.set(10, 20, 10);
        this.scene.add(mainLight);
        
        // 补光
        const fillLight = new THREE.DirectionalLight(0x667eea, 0.4);
        fillLight.position.set(-10, 10, -10);
        this.scene.add(fillLight);
        
        // 点光源（跟随DNA）
     const pointLight = new THREE.PointLight(0x764ba2, 1, 50);
   pointLight.position.set(0, this.params.length / 2, 0);
        this.scene.add(pointLight);
    },
    
    // 创建DNA可视化
    createDNA(helixPoints, colors) {
        this.dnaGroup = new THREE.Group();
        
        // 创建第一条链
        const strand1 = this.createStrand(helixPoints.points1, colors.gradient, true);
        this.dnaGroup.add(strand1);
        
        // 创建第二条链
      const strand2 = this.createStrand(helixPoints.points2, colors.gradient, false);
        this.dnaGroup.add(strand2);
        
        // 创建连接横杠
        const connections = this.createConnections(helixPoints.connections, colors);
        this.dnaGroup.add(connections);
        
        // 居中DNA
        this.dnaGroup.position.y = -this.params.length / 2;
        
        this.scene.add(this.dnaGroup);
    },
    
    // 创建单条链
    createStrand(points, gradientColors, isFirst) {
        const curve = new THREE.CatmullRomCurve3(points);
        const geometry = new THREE.TubeGeometry(curve, points.length, 0.15, 8, false);
        
        // 为每个顶点设置颜色
        const colors = [];
        const positionAttribute = geometry.attributes.position;
     
        for (let i = 0; i < positionAttribute.count; i++) {
          const t = Math.floor((i / positionAttribute.count) * gradientColors.length);
          const color = gradientColors[Math.min(t, gradientColors.length - 1)];
            colors.push(color.r, color.g, color.b);
        }
        
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
        
        const material = new THREE.MeshPhongMaterial({
            vertexColors: true,
            emissive: new THREE.Color(0x667eea),
            emissiveIntensity: this.params.glowIntensity * 0.3,
            shininess: 100,
            transparent: true,
            opacity: 0.9
        });
        
        return new THREE.Mesh(geometry, material);
    },
    
    // 创建连接横杠
    createConnections(connections, colors) {
        const group = new THREE.Group();
        
        connections.forEach((conn, index) => {
            const direction = new THREE.Vector3().subVectors(conn.p2, conn.p1);
          const length = direction.length();
            const geometry = new THREE.CylinderGeometry(0.08, 0.08, length, 6);
            
            const t = index / connections.length;
            const hue = (this.params.baseHue + t * 30) % 360;
            const color = new THREE.Color(`hsl(${hue}, ${this.params.saturation}%, ${this.params.lightness}%)`);
            
            const material = new THREE.MeshPhongMaterial({
                color: color,
                emissive: color,
              emissiveIntensity: this.params.glowIntensity * 0.2,
                transparent: true,
                opacity: 0.7
            });
            
            const cylinder = new THREE.Mesh(geometry, material);
            
            // 定位和旋转
            cylinder.position.copy(conn.p1).add(direction.multiplyScalar(0.5));
            cylinder.quaternion.setFromUnitVectors(
                new THREE.Vector3(0, 1, 0),
            direction.normalize()
            );
          
          group.add(cylinder);
        });
        
        return group;
    },
    
    // 创建粒子系统
    createParticles(particleData) {
        const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(particleData.positions, 3));
        geometry.setAttribute('color', new THREE.Float32BufferAttribute(particleData.colors, 3));
        
      const material = new THREE.PointsMaterial({
            size: 0.15,
            vertexColors: true,
            transparent: true,
        opacity: 0.8,
      blending: THREE.AdditiveBlending,
            depthWrite: false
      });
        
        this.particleSystem = new THREE.Points(geometry, material);
        this.particleSystem.position.y = -this.params.length / 2;
        this.scene.add(this.particleSystem);
  },
    
    // 动画循环
    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        
        // DNA旋转
        if (this.dnaGroup) {
            this.dnaGroup.rotation.y += 0.002 * this.params.animationSpeed;
        }
      
        // 粒子漂浮
     if (this.particleSystem) {
            this.particleSystem.rotation.y += 0.001 * this.params.animationSpeed;
            
            // 粒子上下浮动
            const positions = this.particleSystem.geometry.attributes.position.array;
            const time = Date.now() * 0.001;
         
            for (let i = 0; i < positions.length; i += 3) {
             positions[i + 1] += Math.sin(time + i) * 0.01;
         }
            
            this.particleSystem.geometry.attributes.position.needsUpdate = true;
        }
        
        // 更新控制器（如果存在）
     if (this.controls) {
            this.controls.update();
        }
        
        // 渲染
        this.renderer.render(this.scene, this.camera);
    },
    
  // 窗口大小调整
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    },
    
    // 切换自动旋转
    toggleAutoRotate() {
        if (this.controls) {
            this.controls.autoRotate = !this.controls.autoRotate;
            return this.controls.autoRotate;
      }
    return false;
    },
    
    // 切换粒子显示
    toggleParticles() {
        if (this.particleSystem) {
            this.particleSystem.visible = !this.particleSystem.visible;
       return this.particleSystem.visible;
        }
      return false;
    },
    
    // 重置相机
    resetCamera() {
        this.camera.position.set(20, this.params.length / 2, 30);
        if (this.controls) {
            this.controls.target.set(0, this.params.length / 2, 0);
            this.controls.update();
        } else {
            this.camera.lookAt(0, this.params.length / 2, 0);
     }
    },
    
    // 停止动画
    stop() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    },
  
    // 清理场景
    dispose() {
        this.stop();
        
        if (this.renderer) {
            this.renderer.dispose();
            const container = document.getElementById('canvas-container');
         if (container && this.renderer.domElement) {
              container.removeChild(this.renderer.domElement);
            }
        }
        
        if (this.scene) {
            this.scene.traverse((object) => {
          if (object.geometry) object.geometry.dispose();
                if (object.material) {
                    if (Array.isArray(object.material)) {
          object.material.forEach(material => material.dispose());
                    } else {
                        object.material.dispose();
                }
              }
            });
        }
    }
};
