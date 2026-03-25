import * as THREE from 'three';
import {
  EventDispatcher,
  Matrix4,
  Plane,
  Raycaster,
  Vector2,
  Vector3,
} from 'three';

export class SmartPlateViewer {
  public text;
  public imagePath;
  public fontPath;
  public width;
  public height;
  public savedPositionData;
  public camera;
  public scene: THREE.Scene;
  public renderer;
  public cameraPosition = [0, 0, 100];
  public cameraTarget;
  public boxMesh: THREE.Mesh;
  public targetRotation = 0;
  public targetRotationOnPointerDown = 0;
  public pointerXOnPointerDown = 0;
  public windowHalfX;
  public raycaster = new THREE.Raycaster();
  public point = new THREE.Vector2();
  public useDrag = true;
  public container = null;
  public loadedFont = null;
  public dragControls: DragControls;
  public control = false;
  public fontColour: string = '#000';
  public name: string;
  public drawBounds: boolean = true;

  public toggleBounds(): void {
    this.drawBounds = this.drawBounds;
  }

  public start(
    params,
    callback: (
      w: number,
      h: number,
      x: number,
      y: number,
      scaleSize: number,
      rot_x: number,
      rot_y: number,
      rot_z: number,
      colour: string
    ) => void
  ): void {
    this.control = true;
    if (params !== null) {
      this.name = params.name;
      this.text = params.text || 'HU17 GHS';
      this.imagePath = params.imageInfo.path;
      this.fontPath = params.fontPath;
      this.width = params.imageInfo._width;
      this.height = params.imageInfo._height;
      this.fontColour = params.textInfo.color;
      this.savedPositionData = params;
    }

    this.init(() => {
      callback(
        this.width,
        this.height,
        this.boxMesh.position.x,
        this.boxMesh.position.y,
        this.boxMesh.scale.x,
        this.boxMesh.rotation.x,
        this.boxMesh.rotation.y,
        this.boxMesh.rotation.z,
        this.fontColour
      );
    });
  }

  public startWithPosition(
    params,
    callback: (
      w: number,
      h: number,
      x: number,
      y: number,
      scaleSize: number,
      rot_x: number,
      rot_y: number,
      rot_z: number,
      colour: string
    ) => void
  ): void {
    this.control = true;
    this.useDrag = true;

    if (params !== null) {
      this.name = params.name;
      this.text = params.text;
      this.imagePath = params.imageInfo.path;
      this.fontPath = params.fontPath;
      this.width = params.imageInfo.width;
      this.height = params.imageInfo.height;
      this.fontColour = params.textInfo.color;

      this.savedPositionData = params;
    }

    this.init(() => {
      // complete
      setTimeout(() => {
        this.changeText(this.text, () => {
          // this.container.remove();
          callback(
            this.width,
            this.height,
            this.boxMesh.position.x,
            this.boxMesh.position.y,
            this.boxMesh.scale.x,
            this.boxMesh.rotation.x,
            this.boxMesh.rotation.y,
            this.boxMesh.rotation.z,
            this.fontColour
          );
        });
      }, 100);
    });
  }

  public init(callback: () => void): void {
    if (THREE == null) {
      console.error('three.js import is null');
      return;
    }
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    if (this.renderer == null) {
      console.error('three.js is null');
      return;
    }

    this.container = document.getElementById('smart-plate-viewer-container');
    if (this.container == null) return;

    const textureLoader = new THREE.TextureLoader();
    const textureBackground = textureLoader.load(
      this.imagePath,
      (image: any) => {
        this.windowHalfX = this.width / 2;
        this.renderer.setSize(this.width, this.height);
        this.container.appendChild(this.renderer.domElement);

        this.camera = new THREE.PerspectiveCamera();

        this.camera.position.set(...this.cameraPosition);

        this.cameraTarget = new THREE.Vector3(0, 0, 0);
        this.camera.lookAt(this.cameraTarget);

        this.scene = new THREE.Scene();

        this.scene.background = textureBackground;

        setTimeout(() => {
          this.createText(callback);
        }, 500);
        // this.loadFont(callback);

        // EVENTS
        this.container.style.touchAction = 'none';
        this.container.addEventListener('pointerdown', this.onPointerDown);
      },
      void 0,
      (err) => {
        console.log(err);
      }
    );
  }

  // public loadFont(callback: () => void): void {
  //   const loader = new FontLoader();
  //   var that = this;

  //   loader.load(this.fontPath, function (font) {
  //     that.loadedFont = font;
  //     that.createText(callback);
  //   });
  // }

  public savePositionData(): void {
    if (this.boxMesh) {
      this.savedPositionData.textInfo.position.x = this.boxMesh.position.x;
      this.savedPositionData.textInfo.position.y = this.boxMesh.position.y;
      this.savedPositionData.textInfo.position.z = this.boxMesh.position.z;

      this.savedPositionData.textInfo.scale.x = this.boxMesh.scale.x;
      this.savedPositionData.textInfo.scale.y = this.boxMesh.scale.x;
      this.savedPositionData.textInfo.scale.z = this.boxMesh.scale.x;

      // convert from rads to deg
      // this.savedPositionData.textInfo.rotation._x = THREE.MathUtils.radToDeg(
      //   this.boxMesh.rotation.x
      // );
      // this.savedPositionData.textInfo.rotation._y = THREE.MathUtils.radToDeg(
      //   this.boxMesh.rotation.y
      // );
      // this.savedPositionData.textInfo.rotation._z = THREE.MathUtils.radToDeg(
      //   this.boxMesh.rotation.z
      // );

      this.savedPositionData.textInfo.rotation._x = this.boxMesh.rotation.x;
      this.savedPositionData.textInfo.rotation._y = this.boxMesh.rotation.y;
      this.savedPositionData.textInfo.rotation._z = this.boxMesh.rotation.z;
    }
  }

  public createText(callback: () => void): void {
    if (this.boxMesh) {
      this.savePositionData();

      this.scene.remove(this.boxMesh);
      if (this.useDrag) {
        this.dragControls.removeEventListener('drag', () => this.render());
        this.dragControls.dispose();
      }
    }

    /*
      PLATE VIEWER CONFIG
    */

    var canvasGeometry = null;
    var canvasTexture = null;

    var bannerImage = true;
    var CONFIG_TYPE: 'PLATE_VIEWER' | 'BANNER_IMAGE' = bannerImage
      ? 'BANNER_IMAGE'
      : 'PLATE_VIEWER';
    if (CONFIG_TYPE == 'PLATE_VIEWER') {
      var textCanvas = document.createElement('canvas');
      var context = textCanvas.getContext('2d');
      textCanvas.width = 600;
      textCanvas.height = 60;

      if (!document.fonts.check('60px UKReg')) {
        setTimeout(() => {
          console.warn('retry');
          this.createText(callback);
        }, 5000);
        return;
      }

      if (this.drawBounds) {
        context.fillStyle = 'rgba(255, 255, 255, 0.5)';
        context.fillRect(150, 0, 300, 60);
      }

      context.textAlign = 'center';
      context.font = '60px UKReg';
      context.fillStyle = this.fontColour;

      var __ = context.measureText('WWW WWWW');
      context.fillText(this.text, 300, (60 + 40) / 2);

      canvasTexture = new THREE.Texture(textCanvas);
      canvasTexture.needsUpdate = true;
      canvasGeometry = new THREE.PlaneGeometry(__.width, 40);
      canvasGeometry.computeBoundingBox();
      canvasGeometry.center();
    } else {
      // BANNER IMAGE
      var textCanvas = document.createElement('canvas');
      var context = textCanvas.getContext('2d');
      textCanvas.width = 600;
      textCanvas.height = 60;

      if (!document.fonts.check('60px UKReg')) {
        setTimeout(() => {
          console.warn('retry');
          this.createText(callback);
        }, 5000);
        return;
      }

      if (this.drawBounds) {
        context.fillStyle = 'rgba(255, 255, 255, 0.5)';
        context.fillRect(150, 0, 300, 60);
      }

      context.textAlign = 'center';
      context.font = '60px UKReg';
      context.fillStyle = this.fontColour;

      var __ = context.measureText('WWW WWWW');
      context.fillText(this.text, 300, (60 + 40) / 2);

      canvasTexture = new THREE.Texture(textCanvas);
      canvasTexture.needsUpdate = true;
      canvasGeometry = new THREE.PlaneGeometry(__.width, 60);
      canvasGeometry.computeBoundingBox();
      canvasGeometry.center();
    }

    // this.boxMesh = new THREE.Mesh(geometryText, materialText);
    this.boxMesh = new THREE.Mesh(
      canvasGeometry,
      new THREE.MeshBasicMaterial({
        map: canvasTexture,
        side: THREE.DoubleSide,
        transparent: true,
      })
    );
    if (this.useDrag) {
      this.dragControls = new DragControls(
        [this.boxMesh],
        this.camera,
        this.renderer.domElement
      );
      this.dragControls.addEventListener('drag', () => this.render());
    }

    this.scene.add(this.boxMesh);

    if (typeof this.savedPositionData !== 'undefined') {
      this.boxMesh.position.set(
        parseFloat(this.savedPositionData.textInfo.position.x),
        parseFloat(this.savedPositionData.textInfo.position.y),
        parseFloat(this.savedPositionData.textInfo.position.z)
      );

      this.boxMesh.scale.set(
        parseFloat(this.savedPositionData.textInfo.scale.x),
        parseFloat(this.savedPositionData.textInfo.scale.y),
        parseFloat(this.savedPositionData.textInfo.scale.z)
      );

      this.boxMesh.rotation.x = parseFloat(
        this.savedPositionData.textInfo.rotation._x
      );
      this.boxMesh.rotation.y = parseFloat(
        this.savedPositionData.textInfo.rotation._y
      );
      this.boxMesh.rotation.z = parseFloat(
        this.savedPositionData.textInfo.rotation._z
      );
    }
    this.render(callback);
  }

  public render(callback: () => void = () => {}): void {
    this.renderer.clear();
    this.renderer.render(this.scene, this.camera);
    callback();
  }

  public onPointerDown(event): void {
    if (!this.useDrag) return;
    if (event.isPrimary === false) return;
    event.preventDefault();

    if (this.checkPointerInText(event) === false) {
      this.pointerXOnPointerDown = event.clientX - this.windowHalfX;
      this.targetRotationOnPointerDown = this.targetRotation;

      document.addEventListener('pointermove', this.onPointerMove);
      document.addEventListener('pointerup', this.onPointerUp);
    } else {
      document.addEventListener('pointermove', this.onDrag);
      document.addEventListener('pointerup', this.onPointerUp);
    }
  }

  public checkPointerInText(event): boolean {
    return true; // rotation on mose move disabled
  }

  public onPointerMove(event): void {
    if (event.isPrimary === false) return;

    var pointerX = event.clientX - this.windowHalfX;
    this.targetRotation =
      this.targetRotationOnPointerDown +
      (pointerX - this.pointerXOnPointerDown) * 0.005;
  }

  public onDrag(event): void {
    const eventOnPointerUp = new CustomEvent('PutTextOverImage3DDrag', {
      detail: this.boxMesh.position.toArray(),
    });

    dispatchEvent(eventOnPointerUp);
  }

  public onPointerUp(): void {
    document.removeEventListener('pointermove', this.onPointerMove);
    document.removeEventListener('pointerup', this.onPointerUp);
  }

  public getImage(callback: (_: string) => void): void {
    this.control = false;
    this.drawBounds = false;
    this.createText(() => {
      this.renderer.render(this.scene, this.camera);
      callback(this.renderer.domElement.toDataURL());
      this.control = true;
      this.drawBounds = false;
      this.createText(() => {});
    });
  }

  public setCameraPosition(index, val): void {
    this.cameraPosition[index] = val;
    this.camera.position.set(...this.cameraPosition);

    switch (index) {
      case 0:
        this.cameraTarget.setX(val);
        break;
      case 1:
        this.cameraTarget.setY(val);
        break;
      case 2:
        this.cameraTarget.setZ(val);
        break;
    }
    this.render();
  }

  public setTextPosition(index, val) {
    console.log('update position', index, val);
    switch (index) {
      case 0:
        this.boxMesh.position.setX(val);
        break;
      case 1:
        this.boxMesh.position.setY(val);
        break;
      case 2:
        this.boxMesh.position.setZ(val);
        break;
    }

    this.render();
    return this.boxMesh.position.toArray();
  }

  public incrementTextPosition(index, add) {
    let posVector3 = new THREE.Vector3();
    this.boxMesh.getWorldPosition(posVector3);

    add = parseFloat(add);

    switch (index) {
      case 0:
        add += posVector3.x;
        break;
      case 1:
        add += posVector3.y;
        break;
      case 2:
        add += posVector3.z;
        break;
    }

    return this.setTextPosition(index, add);
  }

  public setTextSize(val): void {
    this.boxMesh.scale.set(val, val, 0);
    this.render();
  }

  public changeText(val, callback: () => void = () => {}): void {
    this.text = val;
    this.createText(callback);
  }

  public setTextRotation(x, y, z): void {
    let radX = THREE.MathUtils.degToRad(x);
    let radY = THREE.MathUtils.degToRad(y);
    let radZ = THREE.MathUtils.degToRad(z);

    this.boxMesh.rotation.set(radX, radY, radZ);
  }

  public tiltText(index, val): void {
    let rad = THREE.MathUtils.degToRad(val);

    switch (index) {
      case 0:
        this.boxMesh.rotateX(rad);
        break;
      case 1:
        this.boxMesh.rotateY(rad);
        break;
      case 2:
        this.boxMesh.rotateZ(rad);
        break;
    }

    this.render();
  }

  public scaleText(val): void {
    this.boxMesh.scale.set(val, val, val);
  }

  public setTextColor(val): void {
    this.fontColour = val;
    this.createText(() => {});
  }

  public getTextJson(): string {
    let _width = this.width;
    let _height = this.height;

    let oTextInfo = {
      name: this.name,
      config: {
        imageInfo: {
          path: this.imagePath,
          _width,
          _height,
        },
        textInfo: {
          color: this.fontColour,
          position: this.boxMesh.position,
          scale: this.boxMesh.scale,
          rotation: this.boxMesh.rotation,
        },
      },
    };
    return JSON.stringify(oTextInfo);
  }
}

export class DragControls extends EventDispatcher {
  public _plane = new Plane();
  public _raycaster = new Raycaster();

  public _pointer = new Vector2();
  public _offset = new Vector3();
  public _intersection = new Vector3();
  public _worldPosition = new Vector3();
  public _inverseMatrix = new Matrix4();

  public _camera;
  public _domElement;
  public _objects;

  public _intersections = [];

  public enabled = true;
  public transformGroup = false;
  public _selected = null;
  public _hovered = null;

  constructor(__objects, __camera, __domElement) {
    super();
    this._domElement = __domElement;
    this._objects = __objects;
    this._camera = __camera;

    this._domElement.style.touchAction = 'none'; // disable touch scroll
    this.activate();
  }

  public activate(): void {
    this._domElement.addEventListener('pointermove', (_) => {
      this.onPointerMove(_);
    });
    this._domElement.addEventListener('pointerdown', (_) => {
      this.onPointerDown(_);
    });
    this._domElement.addEventListener('pointerup', (_) => {
      this.onPointerCancel();
    });
    this._domElement.addEventListener('pointerleave', (_) => {
      this.onPointerCancel();
    });
  }

  public deactivate(): void {
    this._domElement.removeEventListener('pointermove', (_) => {
      this.onPointerMove(_);
    });
    this._domElement.removeEventListener('pointerdown', (_) => {
      this.onPointerDown(_);
    });
    this._domElement.removeEventListener('pointerup', (_) => {
      this.onPointerCancel();
    });
    this._domElement.removeEventListener('pointerleave', (_) => {
      this.onPointerCancel();
    });

    this._domElement.style.cursor = '';
  }

  public dispose(): void {
    this.deactivate();
  }

  public getObjects(): any {
    return this._objects;
  }

  public getRaycaster(): THREE.Raycaster {
    return this._raycaster;
  }

  public onPointerMove(event) {
    if (this.enabled === false) return;

    this.updatePointer(event);

    this._raycaster.setFromCamera(this._pointer, this._camera);

    if (this._selected) {
      if (this._raycaster.ray.intersectPlane(this._plane, this._intersection)) {
        this._selected.position.copy(
          this._intersection.sub(this._offset).applyMatrix4(this._inverseMatrix)
        );
      }

      this.dispatchEvent({ type: 'drag', object: this._selected });

      return;
    }

    // hover support

    if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
      this._intersections.length = 0;

      this._raycaster.setFromCamera(this._pointer, this._camera);
      this._raycaster.intersectObjects(
        this._objects,
        true,
        this._intersections
      );

      if (this._intersections.length > 0) {
        const object = this._intersections[0].object;

        this._plane.setFromNormalAndCoplanarPoint(
          this._camera.getWorldDirection(this._plane.normal),
          this._worldPosition.setFromMatrixPosition(object.matrixWorld)
        );

        if (this._hovered !== object && this._hovered !== null) {
          this.dispatchEvent({ type: 'hoveroff', object: this._hovered });

          this._domElement.style.cursor = 'auto';
          this._hovered = null;
        }

        if (this._hovered !== object) {
          this.dispatchEvent({ type: 'hoveron', object: object });

          this._domElement.style.cursor = 'pointer';
          this._hovered = object;
        }
      } else {
        if (this._hovered !== null) {
          this.dispatchEvent({ type: 'hoveroff', object: this._hovered });

          this._domElement.style.cursor = 'auto';
          this._hovered = null;
        }
      }
    }
  }

  public onPointerDown(event) {
    if (this.enabled === false) return;

    this.updatePointer(event);

    this._intersections.length = 0;

    this._raycaster.setFromCamera(this._pointer, this._camera);
    this._raycaster.intersectObjects(this._objects, true, this._intersections);

    if (this._intersections.length > 0) {
      this._selected =
        this.transformGroup === true
          ? this._objects[0]
          : this._intersections[0].object;

      if (this._selected == null) return;
      if (this._selected.parent == null) return;

      this._plane.setFromNormalAndCoplanarPoint(
        this._camera.getWorldDirection(this._plane.normal),
        this._worldPosition.setFromMatrixPosition(this._selected.matrixWorld)
      );

      if (this._selected == null) return;
      if (this._selected.parent == null) return;

      if (this._raycaster.ray.intersectPlane(this._plane, this._intersection)) {
        this._inverseMatrix.copy(this._selected.parent.matrixWorld).invert();
        this._offset
          .copy(this._intersection)
          .sub(
            this._worldPosition.setFromMatrixPosition(
              this._selected.matrixWorld
            )
          );
      }

      this._domElement.style.cursor = 'move';

      this.dispatchEvent({ type: 'dragstart', object: this._selected });
    }
  }

  public onPointerCancel(): void {
    if (this.enabled === false) return;

    if (this._selected) {
      this.dispatchEvent({ type: 'dragend', object: this._selected });
      this._selected = null;
    }

    this._domElement.style.cursor = this._hovered ? 'pointer' : 'auto';
  }

  public updatePointer(event) {
    const rect = this._domElement.getBoundingClientRect();

    this._pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this._pointer.y = (-(event.clientY - rect.top) / rect.height) * 2 + 1;
  }
}
